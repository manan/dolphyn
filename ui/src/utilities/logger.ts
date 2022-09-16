const isProduction = import.meta.env.PROD;

export const log = (message: any, ...args) => {
  if (!isProduction) {
    if (args.length) {
      console.log(message, args);
    } else {
      console.log(message);
    }
  }
};

export const error = (err: any) => {
  if (!isProduction) console.error(err);
};
