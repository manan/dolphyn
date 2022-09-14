import {Loader as BootstrapFrameworkLoader} from '../lib/bootstrapframework';
import {configure, format, transports} from 'winston';

import {env} from '../env';

export const winstonLoader: BootstrapFrameworkLoader = (): void => {
    configure({
        level: env.log.level,
        transports: [
            new transports.Console({
                level: env.log.level,
                silent: env.isTest,
                format: env.isProduction
                    ? format.combine(
                        format.timestamp(),
                        format.json(),
                    )
                    : format.combine(
                        format.colorize(),
                        format.simple()
                    ),
            })
        ]
    });
};
