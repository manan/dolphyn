import * as express from 'express';
import {ExpressMiddlewareInterface, Middleware} from 'routing-controllers';

import { middleware as tracer } from '../lib/tracer';


@Middleware({ type: 'before' })
export class TracerMiddleware implements ExpressMiddlewareInterface {

    public use(req: express.Request, res: express.Response, next: express.NextFunction): void {
        return tracer(req, res, next);
    }

}
