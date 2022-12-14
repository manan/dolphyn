import {Loader, Settings} from '../lib/bootstrapframework';
import * as mongo from '../db/mongo';
import * as pg from '../db/pg';


export const typeormLoader: Loader = async (settings: Settings | undefined): Promise<void> => {
    await pg.init();
    await mongo.init();

    if (settings) {
        settings.setData('pg', await pg.conn());
        settings.setData('mongo', await mongo.conn());
        settings.onShutdown((): Promise<void> => mongo.conn().destroy());
        settings.onShutdown((): Promise<void> => pg.conn().destroy());
    }
};
