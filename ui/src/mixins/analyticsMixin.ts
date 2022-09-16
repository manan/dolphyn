import { defineComponent } from 'vue';

import * as helpers from '@/helpers/commonFunctions';

export default defineComponent({
  computed: {
    // we use segment as of late 2021
    analytics() {
      return window.analytics;
    },
  },
  methods: {
    analyticsInit(userData) {
      if (helpers.isObjectNullOrEmpty(userData)) return;
      this.analytics.identify(userData.userId, { ...userData });
    },
    logPerformance(name, start, end) {
      const event = {
        name,
        value: end - start,
      };
      this.emitter.emit('show-performance', event);
    },
  },
});
