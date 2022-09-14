import * as express from 'express';
import {logger} from 'express-winston';
import {format, transports} from 'winston';
import {ExpressMiddlewareInterface, Middleware} from 'routing-controllers';

import {id} from '../lib/tracer';
import {env} from '../env';


@Middleware({ type: 'before' })
export class LogMiddleware implements ExpressMiddlewareInterface {

    public use(req: express.Request, res: express.Response, next: express.NextFunction): void {
        const devFormat = format.combine(format.colorize(), format.simple())
        const prodFormat = format.combine(format.timestamp(), format.json())
        return logger({
            transports: [
                new transports.Console({
                    silent: env.isTest,
                    format: env.isDevelopment ? devFormat : prodFormat
                })
            ],
            meta: true,
            metaField: 'meta',
            msg: 'HTTP_CALL',
            level: 'info',
            colorize: true,
            requestWhitelist: ['url', 'headers', 'method', 'httpVersion', 'originalUrl', 'query'],
            headerBlacklist: [
                'authorization',
                'cookie',
            ],
            dynamicMeta: (): object => { return { traceId: id() } }
        })(req, res, next);
    }

}
