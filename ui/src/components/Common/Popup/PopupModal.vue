<template>
  <div :style="modalStyle">
    <div :style="clickCapturerStyle" @click.stop="closePopup()" />
    <div :style="anchorOriginStyle">
      <div :style="anchorStyle"></div>
      <div :style="absAnchorStyle">
        <div :style="relPopupStyle" ref="container">
          <div
            @click.stop
            @keyup.esc.stop="closePopup"
            tabindex="0"
            :style="popupStyle"
            ref="popupWrapper"
            role="dialog"
          >
            <main :style="mainStyle">
              <component
                :is="loadedComponent"
                :vProps="componentData"
                v-bind="componentData"
                @did-enter="didEnter"
              />
            </main>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// import * as logger from '@/utilities/logger';
import { mapGetters } from 'vuex';

import SelectOptions from '@/components/Common/Select/SelectOptions.vue';
import InputDropdownSettings from '@/components/Embeds/Input/InputDropdownSettings.vue';
import InputSliderSettings from '@/components/Embeds/Input/InputSliderSettings.vue';

import InsertListMenu from '@/components/Pane/InsertListMenu.vue';
import InsertSchemaMenu from '@/components/Pane/InsertSchemaMenu.vue';
import InsertMapMenu from '@/components/Pane/InsertMapMenu.vue';
import ConfigPane from '@/components/Pane/ConfigPane.vue';
import AppConfigPane from '@/components/Pane/AppConfigPane.vue';
import PageConfigPane from '@/components/Pane/PageConfigPane.vue';

export default {
  name: 'PopupModal',
  props: {
    anchor: Object,
    hOffset: Object,
    component: String,
    componentData: Object,
    layer: Number,
  },
  data() {
    return {
      offsetY: 6,
      defaultModalStyle: {
        pointerEvents: 'auto',
        position: 'relative',
        // outline: '0',
      },
      clickCapturerStyle: {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100vw',
        height: '100vh',
      },
      defaultAbsAnchorStyle: {
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      },
      defaultRelPopupStyle: {
        position: 'relative',
        pointerEvents: 'auto',
      },
      defaultPopupStyle: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        opacity: '1',
        outline: '0',
      },
      defaultMainStyle: {
        position: 'relative',
        // borderRadius: '4px',
        borderRadius: '8px',
        overflow: 'hidden',
        maxWidth: 'calc(100vw - 24px)',
      },
    };
  },
  computed: {
    ...mapGetters('editor', ['editorHasFocus']),
    loadedComponent() {
      const components = {
        SelectOptions,
        InputDropdownSettings,
        InputSliderSettings,
        InsertSchemaMenu,
        InsertListMenu,
        InsertMapMenu,
        ConfigPane,
        AppConfigPane,
        PageConfigPane,
      };

      return components[this.component];
    },
    modalStyle() {
      return {
        ...this.defaultModalStyle,
        transformOrigin: `${this.anchor.left}px ${this.anchor.top}px`,
      };
    },
    anchorOriginStyle() {
      return {
        position: 'fixed',
        top: `${this.anchor.top}px`,
        left: `${this.anchor.left}px`,
        pointerEvents: 'none',
      };
    },
    anchorStyle() {
      return {
        height: `${this.anchor.height}px`,
        width: `${this.anchor.width}px`,
      };
    },
    absAnchorStyle() {
      let justify = 'flex-start';

      if (this.anchor.tooCloseToBottom) {
        justify = 'flex-end';
      }

      return {
        ...this.defaultAbsAnchorStyle,
        justifyContent: justify,
      };
    },
    relPopupStyle() {
      const style = {
        ...this.defaultRelPopupStyle,
      };

      if (this.anchor.tooCloseToBottom) {
        return {
          ...style,
          bottom: '100%',
        };
      }

      return {
        ...style,
        top: '100%',
      };
    },
    popupStyle() {
      let transform = {
        flexDirection: 'column-reverse',
        transformOrigin: '50% top',
        top: `${this.offsetY}px`,
      };

      if (this.anchor.tooCloseToBottom) {
        transform = {
          flexDirection: 'column',
          transformOrigin: '50% bottom',
          bottom: '6px',
        };
      }

      return {
        ...this.defaultPopupStyle,
        ...this.hOffset,
        ...transform,
      };
    },
    mainStyle() {
      return {
        ...this.defaultMainStyle,
        background: this.appTheme.palette.neutral[0],
        boxShadow: this.appTheme.popupBoxShadow,
      };
    },
  },
  methods: {
    showPopup() {
      document.querySelector('body').classList.add('overflow-hidden');
    },
    closePopup() {
      document.querySelector('body').classList.remove('overflow-hidden');
      // this.emitter.emit('close-popup', {
      //   layer: this.layer,
      // });
      this.hideRelevantPopup();
    },
    didEnter() {
      this.closePopup();
    },
    setFocus() {
      this.$refs.popupWrapper.focus();
    },
    adjustYIfNeeded() {
      const rect = this.$refs.popupWrapper.getBoundingClientRect();
      if (rect.y + rect.height > (window.innerHeight - 12)) {
        const delta = rect.y + rect.height - window.innerHeight;
        this.offsetY = delta * -1 - 24;
      }
    },
    handleResizing() {
      // this.adjustYIfNeeded();
    },
  },
  created() {
    window.addEventListener('resize', this.handleResizing);
  },
  mounted() {
    this.adjustYIfNeeded();

    if (this.editorHasFocus) return;

    if (this.componentData.dontStealFocus) return;

    if (this.componentData.wantsFocus !== undefined
    && this.componentData.wantsFocus === true) {
      return;
    }

    this.setFocus();
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResizing);
    this.emitter.emit('did-close-popup', { component: this.component });
  },
  unmounted() {
  },
};
</script>

<style>
</style>
