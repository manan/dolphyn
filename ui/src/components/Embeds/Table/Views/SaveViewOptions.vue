<template>
  <div :style="containerStyle">
    <div :style="sectionStyle">
      <ContextMenuButton
        title="Save"
        :iconPath="imgSrcPath('icon-add-black')"
        @click.stop="emitAction(0)"
      />
      <ContextMenuButton
        :iconPath="imgSrcPath('icon-copy-to-clipboard')"
        title="Save and paste code"
        @click.stop="emitAction(1)"
      />
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';

import ContextMenuButton from '@/components/Common/Button/ContextMenuButton.vue';

export default {
  name: 'SaveViewOptions',
  components: {
    ContextMenuButton,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      defaultContainerStyle: {
        width: '240px',
        minWidth: '180px',
        position: 'relative',
        overflow: 'hidden auto',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: '1',
        maxWidth: 'calc(100vw - 24px)',
        height: '100%',
        maxHeight: '80vh',
      },
      sectionStyle: {
        padding: '6px 0',
      },
    };
  },
  computed: {
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.popupBackground,
      };
    },
    viewObjectLocal() {
      return this.viewObject(this.vProps.id);
    },
    ...mapGetters('modernTables', ['viewObject', 'currentViewId']),
  },
  methods: {
    transitionToPopup(anchor, width, name, props) {
      const component = {
        name,
        props,
      };

      this.showPopup(component, anchor, width);
    },
    exit() {
      this.hidePopup();
    },
    emitAction(optionId) {
      if (this.vProps.anchor == null) {
        this.exit();
        return;
      }

      // optionId is 0 or 1
      // it tells us if user wants to paste the code for the view or not
      let option = 'saveWithoutCode';
      if (optionId === 1) {
        option = 'saveWithCode';
      }

      let name = this.viewObjectLocal.name.replace(/[\W]+/g, '_');
      name = `df_${name}`;
      const componentData = {
        wantsFocus: true,
        defaultName: name,
        viewId: this.currentViewId(this.vProps.id),
        id: this.vProps.id,
        option,
      };

      this.transitionToPopup(this.vProps.anchor, 320, 'SaveView', componentData);
    },
  },
};
</script>
