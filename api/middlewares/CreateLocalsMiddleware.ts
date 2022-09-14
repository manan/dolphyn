import * as express from 'express';
import {ExpressMiddlewareInterface, Middleware} from 'routing-controllers';


@Middleware({ type: 'before' })
export class CreateLocalsMiddleware implements ExpressMiddlewareInterface {

    public use(req: express.Request, res: express.Response, next: express.NextFunction): void {
        req.locals = { };
        return next();
    }

}
