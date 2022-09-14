import * as path from 'path';
import * as winston from 'winston';
import { id } from '../tracer';

/**
 * core.Log
 * ------------------------------------------------
 *
 * This is the main Logger Object. You can create a scope logger
 * or directly use the static log methods.
 */
export class Logger {

    public static DEFAULT_SCOPE = 'api';

    private static parsePathToScope(filepath: string): string {
        if (filepath.indexOf(path.sep) >= 0) {
            filepath = filepath.replace(process.cwd(), '');
            filepath = filepath.replace(`${path.sep}src${path.sep}`, '');
            filepath = filepath.replace(`${path.sep}dist${path.sep}`, '');
            filepath = filepath.replace(`${path.sep}out${path.sep}`, '');
            filepath = filepath.replace('.ts', '');
            filepath = filepath.replace('.js', '');
            filepath = filepath.replace(path.sep, ':');
        }
        return filepath;
    }

    private readonly scope: string;

    public constructor(scope?: string) {
        this.scope = Logger.parsePathToScope((scope) ? scope : Logger.DEFAULT_SCOPE);
    }

    public debug(message: string, meta: any): void {
        this.log('debug', message, meta);
    }

    public info(message: string, meta: any): void {
        this.log('info', message, meta);
    }

    public warn(message: string, meta: any): void {
        this.log('warn', message, meta);
    }

    public error(message: string, meta: any): void {
        this.log('error', message, meta);
    }

    private log(level: string, message: string, meta: any): void {
        if (winston) {
            winston.log(level, message, { meta: { ...meta, traceId: id(), scope: this.scope }});
        }
    }

}
