import {Loader, Settings} from '../lib/bootstrapframework';
import {DataSource} from 'typeorm';

import {env} from '../env';


export const typeormLoader: Loader = async (settings: Settings | undefined): Promise<void> => {
    const dataSource = new DataSource({
        type: 'postgres',
        url: env.db.pg.uri,
        logging: env.isProduction ? false : [ 'query' ],
        migrationsRun: true,
        synchronize: false,
        entities: [ env.db.pg.entities ],
        migrations: [ env.db.pg.migrations ]
    });

    await dataSource.initialize()

    if (settings) {
        settings.setData('connection', dataSource);
        settings.onShutdown((): Promise<void> => dataSource.destroy());
    }
};
