/* eslint-disable newline-per-chained-call */
/* eslint-disable import/namespace */
/* eslint-disable import/default */
/* eslint-disable no-unused-vars */

import { createApp } from 'vue';
import mitt from 'mitt';
import VueHighlightJS from 'vue3-highlightjs';
import InlineSvg from 'vue-inline-svg';

import * as Sentry from '@sentry/vue';
import { BrowserTracing } from '@sentry/tracing';
import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';

import App from './App.vue';
import router from './router';
import store from './store';
import overlayMixin from './mixins/overlayMixin';
import themeMixin from './mixins/themeMixin';
import analyticsMixin from './mixins/analyticsMixin';
import permissionsMixin from './mixins/permissionsMixin';
import docsMixin from './mixins/docsMixin';

import global from '@/global/global';
import jwtActions from '@/global/magicAuth';
import { IonicVue } from '@ionic/vue';

import Particles from 'vue3-particles';

const emitter = mitt();

const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

const app = createApp(App).use(Particles).use(store).use(IonicVue).use(router).use(pinia);

// Sentry.init({
//   app,
//   dsn: 'https://3af57dad071c4ef190a6e6ae3a347a0d@o1358848.ingest.sentry.io/6646155',
//   integrations: [
//     new BrowserTracing({
//       routingInstrumentation: Sentry.vueRouterInstrumentation(router),
//       tracingOrigins: ['localhost', 'dolphyn.io', 'dev.dolphyn.io', 'app.dolphyn.io', /^\//],
//     }),
//   ],
//   // Set tracesSampleRate to 1.0 to capture 100%
//   // of transactions for performance monitoring.
//   // We recommend adjusting this value in production
//   tracesSampleRate: 1.0,
//   logErrors: true,
// });

app.use(VueHighlightJS);
app.config.globalProperties.emitter = emitter;
app.config.globalProperties.global = global;
app.config.globalProperties.jwtActions = jwtActions;
app.config.globalProperties.window = window;

app.config.performance = true;
app.mixin(overlayMixin);
app.mixin(themeMixin);
app.mixin(analyticsMixin);
app.mixin(permissionsMixin);
app.mixin(docsMixin);

app.component('inline-svg', InlineSvg);

app.mount('#dolphyn-app');

app.config.performance = true;
