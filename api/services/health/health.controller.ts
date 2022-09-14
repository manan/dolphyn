import {Get, JsonController} from 'routing-controllers';

import {env} from '../../env';


@JsonController()
export class HealthController {

    @Get('/health')
    public get(): object {
        // TODO(manan): check network connections db, redis
        return { status: 'serving', version: env.app.version };
    }

}
