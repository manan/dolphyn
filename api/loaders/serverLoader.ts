import {Application} from 'express';
import * as http from 'http';
import * as _ from 'lodash';

import {Loader as BootstrapFrameworkLoader, Settings as BootstrapSettings} from '../lib/bootstrapframework';
import {env} from '../env';


export const serverLoader: BootstrapFrameworkLoader = (settings?: BootstrapSettings): void => {
    if (settings) {
        const app: Application = settings.getData('express_app');

        if (_.isNil(app))
            throw Error('Error bootstrapping server');

        // Run server
        const server = http.createServer(app);
        server.listen(env.app.port);
        settings.setData('http_server', server);
        settings.onShutdown(() => server.close());

        server.on('error', (error: NodeJS.ErrnoException): void => {
            if (error.syscall !== 'listen') throw error;

            console.error(error.code);
            process.exit(1);
        });

        server.on('listening', () => {
            return
        });
    }
};

