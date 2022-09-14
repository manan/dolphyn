import {Loader as BootstrapFrameworkLoader} from '../lib/bootstrapframework';


export const processLoader: BootstrapFrameworkLoader = (): void => {
    /**
     * Error handlers for uncaughtException and unhandledRejection
     */
    process.on('uncaughtException', (e: Error): void => {
        console.error('UNCAUGHT_EXCEPTION');
        console.error(e.message);
        process.exit(1);
    });

    process.on('unhandledRejection', (e: any): void => {
        console.error('UNHANDLED_REJECTION');
        console.error(JSON.stringify(e));
        process.exit(1);
    });
};
