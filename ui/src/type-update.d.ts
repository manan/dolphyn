/* eslint-disable no-unused-vars */
import { Emitter } from 'mitt';

export {};

declare module 'vue' {
  interface ComponentCustomProperties {
    emitter: Emitter;
    global: any;
    jwtActions: any;
  }
}

declare global {
  interface Window {
    analytics: any;
  }

  interface CSS {
    paintWorklet: any;
  }
}
