import {DataSource} from 'typeorm';
import * as _ from 'lodash';
import {env} from '../env';


let _pg;

export function conn() {
    if (_.isNil(_pg))
        throw new Error('Postgres connection not initialized yet')
    return _pg;
}

export async function init() {
    _pg = new DataSource({
        type: 'postgres',
        url: env.db.pg.uri,
        logging: env.isProduction ? false : [ 'query' ],
        migrationsRun: true,
        synchronize: false,
        entities: [ env.db.pg.entities ],
        migrations: [ env.db.pg.migrations ]
    });

    return await _pg.initialize()
}
