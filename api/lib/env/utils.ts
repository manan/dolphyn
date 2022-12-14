import {join} from 'path';

export function getOsEnv(key: string, _default?: string): string {
    if (typeof process.env[key] === 'undefined' && typeof _default === 'undefined') {
        throw new Error(`Environment variable ${key} is not set.`);
    }

    if (typeof process.env[key] !== 'undefined')
        return process.env[key] as string;

    return _default as string;
}

export function getOsEnvOptional(key: string): string | undefined {
    return process.env[key];
}

export function getOsEnvArray(key: string, _default?: string, delimiter = ','): Array<string> {
    return getOsEnv(key, _default).split(delimiter);
}

export function getPath(path: string): string {
    return path.slice(-3) === '.ts'
        ? join(process.cwd(), 'api', 'out', path.slice(0, -3) + '.js')
        : join(process.cwd(), 'api', 'out', path);
}

export function toBool(value?: string): boolean {
    return value === 'true';
}

export function normalizePort(port: string): number | string | boolean {
    const parsedPort = parseInt(port, 10);
    if (isNaN(parsedPort)) { // named pipe
        return port;
    }
    if (parsedPort >= 0) { // port number
        return parsedPort;
    }
    return false;
}
