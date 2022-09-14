
export class BootstrapFrameworkError extends Error {

    public constructor() {
        super();
        Object.setPrototypeOf(this, BootstrapFrameworkError.prototype);

        this.name = 'BootstrapFrameworkError';
        this.message = 'Cannot shutdown because framework is not bootstrapped yet.';
    }

}
