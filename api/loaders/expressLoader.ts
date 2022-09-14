import {Application} from 'express';
import {createExpressServer} from 'routing-controllers';

import {Loader as BootstrapFrameworkLoader, Settings as BootstrapSettings} from '../lib/bootstrapframework';
import {env} from '../env';
import {
    CompressionMiddleware,
    CorsMiddleware,
    CreateLocalsMiddleware,
    ErrorHandlerMiddleware,
    FinalMiddleware,
    LogMiddleware,
    SecurityHstsMiddleware,
    SecurityMiddleware,
    TracerMiddleware
} from '../middlewares';


export const expressLoader: BootstrapFrameworkLoader = (settings?: BootstrapSettings): void => {
    if (settings) {
        /**
         * We create a new express server instance.
         * We could have also use useExpressServer here to attach controllers to an existing express instance.
         */
        const app: Application = createExpressServer({
            classTransformer: true,
            routePrefix: env.app.routePrefix,
            defaultErrorHandler: false,
            validation: true,

            /**
             * We can add options about how routing-controllers should configure itself.
             * Here we specify what controllers should be registered in our express server.
             */
            controllers: [ env.app.controllers ],
            middlewares: [
                SecurityHstsMiddleware,
                SecurityMiddleware,
                CreateLocalsMiddleware,
                TracerMiddleware,
                CorsMiddleware,
                CompressionMiddleware,
                LogMiddleware,
                FinalMiddleware,
                ErrorHandlerMiddleware
            ],
        });

        settings.setData('express_app', app);
    }
};
