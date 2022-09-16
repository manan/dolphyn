<template>
  <div :style="containerStyle">
    <div
      :style="innerContainerStyle"
      @keyup.esc.stop="closeModal()"
      ref="modalWrapper"
      tabindex="-1"
    >
      <div
        style="width: 100%; height: 100%;"
        @click="closeModal()"
      />
      <!-- <div :style="dialogStyle" @click.stop>
        <component :is="loadedComponent" :vProps="componentData" />
      </div> -->
      <div :style="dialogStyle">
        <component :is="loadedComponent" :vProps="componentData" v-bind="componentData" />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  name: 'Modal',
  components: {
  },
  props: {
    customStyle: Object,
    componentName: String,
    componentData: Object,
    layer: Number,
  },
  data() {
    return {
      containerStyle: {
        pointerEvents: 'auto',
        position: 'relative',
        zIndex: '0',
      },
      defaultInnerContainerStyle: {
        position: 'fixed',
        inset: '0px',
        zIndex: '99',
      },
      defaultDialogstyle: {
        display: 'flex',
        flexDirection: 'column',
        position: 'absolute',
        maxWidth: '960px',
        margin: '0 auto',
        borderRadius: '6px',
        // borderRadius: '8px',
        overflow: 'hidden',
      },
    };
  },
  computed: {
    loadedComponent() {
      const components = {
      };

      return components[this.componentName];
    },
    innerContainerStyle() {
      return {
        ...this.defaultInnerContainerStyle,
        background: this.customStyle.background,
      };
    },
    dialogStyle() {
      let maxWidth = '960px';
      if (this.isWide) {
        // maxWidth = '1200px';
        maxWidth = '1285px';
      }
      return {
        ...this.defaultDialogstyle,
        ...this.customStyle.dialogStyle,
        background: this.appTheme.mainBackground,
        boxShadow: this.appTheme.modalBoxShadow,
        maxWidth,
      };
    },
    isWide() {
      if (this.currModalId == null) return false;
      // return this.isEditing && this.stickyMenus.length > 0;
      return false;
    },
    isEditing() {
      if (this.currModalId == null) return false;
      return this.pageType(this.currModalId) === 'file';
    },
    ...mapGetters('misc', ['currModalId']),
    ...mapGetters('modernPages', ['stickyMenus', 'pageType']),
  },
  methods: {
    closeModal() {
      document.querySelector('body').classList.remove('overflow-hidden');
      this.hideModal(this.layer);
    },
    openModal() {
      document.querySelector('body').classList.add('overflow-hidden');
    },
    setFocus() {
      this.$refs.modalWrapper.focus();
    },
  },
  watch: {
  },
  created() {
    this.emitter.on('close-modal', this.closeModal);
    this.emitter.on('focus-modal', this.setFocus);
  },
  mounted() {
    // Note - previously wasnt setting focus for layer 0
    // so may have broke something
    this.setFocus();
  },
  beforeUnmount() {
    // logger.log('exiting modal');
  },
  unmounted() {
    this.emitter.off('close-modal', this.closeModal);
    this.emitter.off('focus-modal', this.setFocus);
  },
};
</script>
