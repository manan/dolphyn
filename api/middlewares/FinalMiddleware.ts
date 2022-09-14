import {ExpressMiddlewareInterface, HttpError, Middleware} from 'routing-controllers';
import {NextFunction, Request, Response} from 'express';


@Middleware({ type: 'after' })
export class FinalMiddleware implements ExpressMiddlewareInterface {

    public use(req: Request, res: Response, next: NextFunction): void {
        if (!res.headersSent) {
            return next(new HttpError(404, 'Not found'));
        }
    }

}
