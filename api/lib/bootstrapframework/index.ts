import {Framework} from './Framework';
import {Config} from './Config';
import {Loader} from './Loader';

// -------------------------------------------------------------------------
// Handy Exports
// -------------------------------------------------------------------------

export * from './Settings';
export * from './Framework';
export * from './Loader';
export * from './ShutdownHandler';
export * from './Config';

// -------------------------------------------------------------------------
// Facade functions
// -------------------------------------------------------------------------

/**
 * Creates a new bootstrap framework instance that can be configured and launched.
 */
export function bootstrap(config: Config): Promise<Framework>;
export function bootstrap(modules: Loader[]): Promise<Framework>;
export function bootstrap(configOrModules: Config|Loader[]): Promise<Framework> {
    const bootstrapConfig: Config = configOrModules instanceof Array ? { loaders: configOrModules } : configOrModules;
    return new Framework()
        .config(bootstrapConfig.config!)
        .registerLoaders(bootstrapConfig.loaders!)
        .bootstrap();
}
