import {Settings} from './Settings';

/**
 * Loader is a function that executes in order on bootstrap.
 */
export interface Loader {
    (options?: Settings): Promise<any>|any;
}
