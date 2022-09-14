import {BadRequestError, HttpError, InternalServerError, NotFoundError, UnauthorizedError} from 'routing-controllers';
import {ValidationError} from 'class-validator';

import {Logger} from '../../lib/logger';
import {env} from '../../env';


const log = new Logger(__filename);

export function transformToHttpError(err: any): HttpError {
    if (err instanceof HttpError)
        return err;

    if (err.name === 'QueryFailedError')
        return new BadRequestError(env.isDevelopment ? err.message : 'Query execution failed');

    if (err.name === 'EntityNotFound')
        return new NotFoundError(env.isDevelopment ? err.message : 'Entity not found');

    if (err.name === 'JsonWebTokenError')
        return new UnauthorizedError(env.isDevelopment ? err.message : 'Unauthorized');

    return new InternalServerError(env.isDevelopment ? err.message : 'Internal Server Error')
}


export function transformValidationErrors(err: ValidationError): object {
    let children: Array<object> = [];
    if (err.children && err.children.length > 0) {
        children = err.children.map(c => transformValidationErrors(c))
    }

    return {
        field: err.property,
        constraints: err.constraints,
        children: children.length > 0 ? children : undefined
    };
}
