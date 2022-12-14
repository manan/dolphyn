import {MongoClient} from 'mongodb';
import * as _ from 'lodash';
import {env} from '../env';


let _mongo;

export function conn() {
    if (_.isNil(_mongo))
        throw new Error('Mongo connection not initialized yet')
    return _mongo;
}

export async function init() {
    _mongo = new MongoClient(env.db.mongo.uri);
    await _mongo.connect();
    await _mongo.db('admin').command({ ping: 1 });
    return _mongo;
}
