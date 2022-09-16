/* eslint-disable prefer-object-spread */
import { defineComponent } from 'vue';

interface dialogStyleType {
  transition?: string;
  background?: string;
  dialogStyle: {
    top: string;
    left: string;
    right?: string;
    height?: string;
    transform?: string;
  };
}

export default defineComponent({
  data() {
    return {
      mixinDefaultModalStyle: {
        top: '50%',
        left: '50%',
        transform: 'translateX(-50%) translateY(-50%)',
      },
      mixinEditorModalStyle: {
        top: '72px',
        left: '72px',
        right: '72px',
        height: 'calc(100% - 144px)',
      },
    };
  },
  computed: {
    defaultEditorDialogStyle() {
      return {
        transition: 'unset',
        background: 'rgba(0, 0, 0, 0.4)',
        dialogStyle: {
          ...this.mixinEditorModalStyle,
        },
      };
    },
    defaultModalDialogStyle() {
      return {
        background: 'rgba(0, 0, 0, 0.6)',
        dialogStyle: {
          ...this.mixinDefaultModalStyle,
        },
      };
    },
  },
  methods: {
    showModal(componentName, props, asEditor = true) {
      let style: dialogStyleType = {
        ...this.defaultEditorDialogStyle,
      };

      if (!asEditor) {
        style = {
          ...this.defaultModalDialogStyle,
        };
      }

      const payload = {
        componentName,
        // componentData: props
        componentData: {
          ...props,
          inModal: true,
          modalLevel: 0,
        },
        customStyle: style,
      };

      this.emitter.emit('show-modal', payload);
    },
    showModal2(componentName, props) {
      const style = {
        ...this.defaultModalDialogStyle,
      };

      const payload = {
        componentName,
        // componentData: props,
        componentData: {
          ...props,
          inModal: true,
          modalLevel: 1,
        },
        customStyle: style,
      };
      this.emitter.emit('show-modal-2', payload);
    },
    hideModal(layer = 0) {
      if (layer === 0) this.emitter.emit('hide-modal');
      else this.emitter.emit('hide-modal-2');
    },
    showPopup(component, anchor, width, customOffset = null) {
      let offset = {
        left: `${this.xOffsetForPopup(anchor, width)}px`,
      };

      if (customOffset) {
        // offset = {
        //   ...customOffset,
        // };
        offset = Object.assign({}, customOffset);
      }

      this.emitter.emit('show-popup', {
        component,
        anchor,
        offset,
      });
    },
    hidePopup() {
      this.emitter.emit('hide-popup');
    },
    showPopup2(component, anchor, width) {
      const offset = {
        left: `${this.xOffsetForPopup(anchor, width)}px`,
      };

      this.emitter.emit('show-popup-2', {
        component,
        anchor,
        offset,
      });
    },
    hidePopup2() {
      this.emitter.emit('hide-popup-2');
    },
    hideRelevantPopup() {
      this.emitter.emit('close-popup');
    },
    showSecondaryPopup(component, anchor, isCovering = false, withFade = false) {
      this.emitter.emit('show-secondary-popup', {
        component,
        anchor,
        isCovering,
        withFade,
      });
    },
    hideSecondaryPopup() {
      this.emitter.emit('hide-secondary-popup');
    },
    showNotification(notification) {
      this.emitter.emit('show-notification', notification);
    },
    hideNotification() {
      this.emitter.emit('hide-notification');
    },
    xOffsetForPopup(anchor, width) {
      const midAnchor = anchor.left + (anchor.width / 2);

      if (midAnchor + (width / 2) > window.innerWidth) {
        const delta = midAnchor + (width / 2) - window.innerWidth;
        return -1 * (delta + 12);
      } if (midAnchor - (width / 2) <= 0) {
        const delta = midAnchor - (width / 2);
        return (-1 * delta) + 12;
      }

      return 0;
    },
  },
});
