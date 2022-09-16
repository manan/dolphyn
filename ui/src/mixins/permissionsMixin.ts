// import store from '@/store/index';
import { defineComponent } from 'vue';

import { mapGetters } from 'vuex';
import * as helpers from '@/helpers/commonFunctions';
// import * as pageAccessFunctions from '@/helpers/pageAccessFunctions';
import * as loaders from '@/logic/pageLoad/loaders';

export default defineComponent({
  data() {
    return {
    };
  },
  computed: {
    permissionsFromAccess() {
      let page = this.currPage;
      if (helpers.isObjectNullOrEmpty(page)) {
        page = this.currAnchor;
      }
      return this.permissionsObject(page?.pageId);
    },
    permissions() {
      // this is the final permissions object
      // this should juxtapose access levels (view, edit, comment)
      // and billing level stuff (free, paid)
      return this.permissionsFromAccess;
    },
    isInApp() {
      return loaders.isInAppView(this.$route?.path);
    },
    isInAppEdit() {
      return loaders.isInAppEdit(this.$route?.path);
    },
    ...mapGetters('modernPages', ['currPage', 'currAnchor', 'permissionsObject']),
  },
  methods: {
  },
});
