import {Settings} from './Settings';
import {Loader} from './Loader';
import {ConfigOptions} from './Config';
import {BootstrapFrameworkError} from './errors/BootstrapFrameworkError';


export class Framework {

    // -------------------------------------------------------------------------
    // Private Properties
    // -------------------------------------------------------------------------

    /**
     * Stores framework configuration.
     */
    private frameworkConfig?: ConfigOptions;

    /**
     * Stores configurations from all configuration files provided.
     */
    private allConfiguration: any = {};

    /**
     * Stores all registered loaders.
     */
    private loaders: Loader[] = [];

    /**
     * Stores all settings of loaders bootstrapped.
     * If its undefined it means framework is not bootstrapped yet.
     */
    private frameworkSettings?: Settings;

    // -------------------------------------------------------------------------
    // Public Methods
    // -------------------------------------------------------------------------

    config(config: ConfigOptions|string|string[]): this {
        const appRootDir = process.cwd()
        if (config instanceof String) {
            this.allConfiguration = require(appRootDir + '/' + config + '.json') || {};
            if (this.allConfiguration.microframework)
                this.frameworkConfig = this.allConfiguration.microframework;
        } else if (config instanceof Array) {
            if (config.length > 0) {
                this.allConfiguration = {};
                Object.assign(this.allConfiguration, ...config.map(conf => require(appRootDir + '/' + conf + '.json') || {}));
            }
        } else {
            this.frameworkConfig = config as ConfigOptions;
        }

        return this;
    }

    registerLoader(loader: Loader): this {
        this.loaders.push(loader);
        return this;
    }

    registerLoaders(loaders: Loader[]): this;
    registerLoaders(...loaders: Loader[]): this;
    registerLoaders(loaders: any /* MicroframeworkModule[]|MicroframeworkModule[][] */): this {
        ((loaders as any[]) || []).forEach(loader => {
            if (loader instanceof Array) {
                this.loaders.push(...loader);
            } else {
                this.loaders.push(loader);
            }
        });
        return this;
    }

    /**
     * Bootstraps and loads all loaders.
     */
    bootstrap(): Promise<this> {
        this.frameworkSettings = new Settings(this.allConfiguration);
        const bootstrapTime = +new Date();

        return this.createBootstrapTimeout()
            .then(() => {
                return this.runInSequence(this.loaders, loader => {
                    const loaderResult = loader(this.frameworkSettings);
                    return loaderResult instanceof Promise ? loaderResult : Promise.resolve();
                });

            }).then(() => {
                if (this.frameworkConfig && this.frameworkConfig.showBootstrapTime)
                    console.log(`Application is up and running. It took ${+new Date() - bootstrapTime - (this.frameworkConfig.bootstrapTimeout || 0)} ms to bootstrap the app.`);

                return this;
            });
    }

    /**
     * Shutdowns framework and everything loaders registered for shutdown.
     */
    shutdown(): Promise<this> {
        if (!this.frameworkSettings)
            throw new BootstrapFrameworkError();

        return this.runInSequence(this.frameworkSettings.getShutdownHandlers(), handler => {
            const handlerResult = handler();
            return handlerResult instanceof Promise ? handlerResult : Promise.resolve();
        }).then(() => this);
    }

    /**
     * Returns settings used and modified by bootstrapped loaders.
     * If framework was not bootstrapped yet, this accessor will throw an error.
     */
    get settings(): Settings {
        if (!this.frameworkSettings)
            throw new BootstrapFrameworkError();

        return this.frameworkSettings;
    }

    // -------------------------------------------------------------------------
    // Private Methods
    // -------------------------------------------------------------------------

    /**
     * Runs given callback that returns promise for each item in the given collection in order.
     * Operations executed after each other, right after previous promise being resolved.
     */
    private runInSequence<T, U>(collection: T[], callback: (item: T) => Promise<U>): Promise<U[]> {
        const results: U[] = [];
        return collection.reduce((promise, item) => {
            return promise.then(() => {
                return callback(item);
            }).then(result => {
                results.push(result);
            });
        }, Promise.resolve()).then(() => {
            return results;
        });
    }

    /**
     * Creates a promise which will resolve when bootstrap timeout is out.
     */
    private createBootstrapTimeout(): Promise<void> {
        return new Promise<void>((ok, fail) => {
            if (!this.frameworkConfig || !this.frameworkConfig.bootstrapTimeout)
                return ok();

            setTimeout(ok, this.frameworkConfig.bootstrapTimeout);
        });
    }

}

