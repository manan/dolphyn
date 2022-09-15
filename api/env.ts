import * as dotenv from 'dotenv';
import * as path from 'path';

import {getOsEnv, getOsEnvOptional, getPath, normalizePort, toBool} from './lib/env';

/**
 * Load .env file or for tests the .env.test file.
 */
dotenv.config({ path: path.join(process.cwd(), `.env${((process.env.NODE_ENV === 'test') ? '.test' : '')}`) });

/**
 * Environment variables
 */
export const env = {
    node: process.env.NODE_ENV || 'production',
    isProduction: !process.env.NODE_ENV || process.env.NODE_ENV === 'production',
    isTest: process.env.NODE_ENV === 'test',
    isDevelopment: process.env.NODE_ENV === 'development',
    app: {
        version: getOsEnv('APP_VERSION', '-'),
        port: normalizePort(process.env.PORT || getOsEnv('APP_PORT', '3000')),
        routePrefix: getOsEnv('APP_ROUTE_PREFIX', ''),
        signingSecret: getOsEnv('APP_SIGNING_SECRET', ''),
        controllers: getPath('api/services/**/*.controller.ts')
    },
    log: {
        level: getOsEnv('LOG_LEVEL', 'info'),
        json: toBool(getOsEnvOptional('LOG_JSON')),
    },
};
