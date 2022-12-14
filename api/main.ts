import 'reflect-metadata';

import {bootstrap} from './lib/bootstrapframework';

import {processLoader} from './loaders/processLoader';
import {winstonLoader} from './loaders/winstonLoader';
import {expressLoader} from './loaders/expressLoader';
import {serverLoader} from './loaders/serverLoader';
import {typeormLoader} from './loaders/typeormLoader';

import {Logger} from './lib/logger';
import {env} from './env';

/**
 * EXPRESS APP INITIALIZATION
 * ----------------------------------------
 *
 * The basic layer of this app is express. For further information visit
 * the 'README.md' file.
 */

const log = new Logger(__filename);

(async(): Promise<void> => {
    try {
        await bootstrap({
            /**
             * Configure all your modules during microframework bootstrap process.
             * All loaders are executed one by one in a sequential order.
             */
            loaders: [
                processLoader,
                winstonLoader,
                typeormLoader,
                expressLoader,
                serverLoader,
            ],
        });

        log.info('LISTENING', { port: env.app.port, version: env.app.version, env: env.node });
    } catch (err: any) {
        log.error('FAILED', { version: env.app.version, message: err.message });
        process.exit(1);
    }
})();
