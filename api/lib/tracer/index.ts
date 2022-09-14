import * as express from 'express';
import { AsyncLocalStorage, AsyncResource } from 'async_hooks';
import { EventEmitter } from 'events';
import { v4 as uuid } from 'uuid';

// Wrappers
const isWrappedSymbol = Symbol('tracer-is-wrapped');
const wrappedSymbol = Symbol('tracer-wrapped-function');

function wrapEmitterMethod(emitter: any, method: string, wrapper: any) {
    if (emitter[method][isWrappedSymbol]) return;

    const wrapped = wrapper(emitter[method], method);
    wrapped[isWrappedSymbol] = true;
    emitter[method] = wrapped;

    return wrapped;
}

function wrapEmitter (emitter: EventEmitter, asyncResource: AsyncResource) {
    for (const method of [ 'on', 'addListener', 'prependListener' ]) {
        wrapEmitterMethod(emitter, method, (original: any) => function (this: any, name: any, handler: any) {
            handler[wrappedSymbol] = asyncResource.runInAsyncScope.bind(asyncResource, handler, emitter);
            return original.call(this, name, handler[wrappedSymbol]);
        });
    }

    for (const method of [ 'off', 'removeListener' ]) {
        wrapEmitterMethod(emitter, method, (original: any) => function (this: any, name: any, handler: any) {
            return original.call(this, name, handler[wrappedSymbol] || handler);
        });
    }
}


// Core Functions
const als = new AsyncLocalStorage();

export const middleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const traceId = uuid();
    als.run(traceId, () => {
        const asyncResource = new AsyncResource('tracer');
        wrapEmitter(req, asyncResource);
        wrapEmitter(res, asyncResource);
        next();
    });
};

export const id = () => als.getStore();

module.exports = {
    middleware,
    id
};
