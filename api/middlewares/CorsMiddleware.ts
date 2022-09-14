import * as express from 'express';
import cors from 'cors';
import {ExpressMiddlewareInterface, Middleware} from 'routing-controllers';


@Middleware({ type: 'before' })
export class CorsMiddleware implements ExpressMiddlewareInterface {

    public use(req: express.Request, res: express.Response, next: express.NextFunction): void {
        return cors({ credentials: true, origin: true })(req, res, next);
    }

}
