import * as express from 'express';
import {ExpressErrorMiddlewareInterface, Middleware} from 'routing-controllers';
import {ValidationError} from 'class-validator';

import {transformToHttpError, transformValidationErrors} from '../utils/error-transformers';
import {Logger} from '../lib/logger';


@Middleware({ type: 'after' })
export class ErrorHandlerMiddleware implements ExpressErrorMiddlewareInterface {

    private log = new Logger(__filename);

    public error(error: any, req: express.Request, res: express.Response): void {
        error = transformToHttpError(error);
        res.status(error.httpCode || 500);

        if (error.name === 'BadRequestError') {
            const errors = error.errors?.map((errObject: ValidationError): object => {
                return transformValidationErrors(errObject);
            });

            this.log.info(error.name, { message: error.message, errors });

            res.json({
                type: 'BadRequestError',
                title: error.message,
                detail: 'Something went wrong. Please try again later.',
                meta: { errors }
            });

        } else {
            this.log.info(error.name, { message: error.message });

            res.json({
                type: error.name,
                title: error.message,
                detail: 'Something went wrong. Please try again later.',
                meta: { }
            });
        }
    }

}
