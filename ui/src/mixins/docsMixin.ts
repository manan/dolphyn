import { defineComponent } from 'vue';

import docs from '@/global/docs';

export default defineComponent({
  computed: {
    docs() {
      return docs.docs();
    },
  },
});
