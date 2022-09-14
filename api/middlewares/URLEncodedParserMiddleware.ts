import * as bodyParser from 'body-parser';
import * as express from 'express';
import {ExpressMiddlewareInterface} from 'routing-controllers';


export class URLEncodedParserMiddleware implements ExpressMiddlewareInterface {

    public use(req: express.Request, res: express.Response, next: express.NextFunction): void {
        return bodyParser.urlencoded({
            extended: false,
            verify: (req: express.Request, res: express.Response, buf: Buffer, enc: any) => {
                if (buf && buf.length) {
                    req.locals.rawBody = buf.toString(enc || 'utf8')
                }
            }
        })(req, res, next);
    }

}
