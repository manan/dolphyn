<template>
  <div :style="containerStyle" class="default-overlay-container">
    <transition :name="modalTransition" mode="out-in">
      <Modal
        v-if="modal"
        :componentName="modal.componentName"
        :componentData="modal.componentData"
        :customStyle="modal.customStyle"
        :layer="0"
      />
    </transition>
    <transition name="grow" mode="out-in">
      <PopupModal
        v-if="popup2"
        :anchor="popup2.anchor"
        :hOffset="popup2.offset"
        :component="popup2.component.name"
        :componentData="popup2.component.props"
        :layer="1"
        style="z-index: 1;"
      />
    </transition>
    <transition name="grow" mode="out-in">
      <PopupModal
        v-if="popup"
        :anchor="popup.anchor"
        :hOffset="popup.offset"
        :component="popup.component.name"
        :componentData="popup.component.props"
        :layer="0"
      />
    </transition>
    <transition :name="spTransition" mode="out-in">
      <SecondaryPopup
        v-if="secondaryPopup"
        :anchor="secondaryPopup.anchor"
        :component="secondaryPopup.component"
        :isCovering="secondaryPopup.isCovering"
      />
    </transition>
    <!-- <transition name="grow" mode="out-in">
      <CommandPopup
        v-if="commandWindowAnchor"
        :anchor="commandWindowAnchor"
      />
    </transition> -->
    <transition name="fade" mode="out-in">
      <Modal
        v-if="modal2"
        :componentName="modal2.componentName"
        :componentData="modal2.componentData"
        :customStyle="modal2.customStyle"
        :layer="1"
      />
    </transition>
    <!-- <Tooltip v-if="tooltip" :tooltip="tooltip" /> -->
    <transition name="fade" mode="out-in">
      <Notification v-if="notification" :notification="notification" />
    </transition>
  </div>
</template>

<script>
// import Tooltip from '@/components/Common/Tooltip/Tooltip.vue';
import PopupModal from '@/components/Common/Popup/PopupModal.vue';
import SecondaryPopup from '@/components/Common/Popup/SecondaryPopup.vue';
import Modal from '@/components/Common/Modal/Modal.vue';
// import CommandPopup from '@/components/Editor/CommandWindow/CommandPopup.vue';
import Notification from '@/components/Notification/Notification.vue';

export default {
  name: 'TheOverlayContainer',
  inject: ['global'],
  components: {
    // Tooltip,
    PopupModal,
    SecondaryPopup,
    Modal,
    // CommandPopup,
    Notification,
  },
  props: {
  },
  data() {
    return {
      tooltip: null,
      selection: null,
      commandWindowAnchor: null, // doubles as its show boolean
      modal: null,
      modal2: null,
      popup: null,
      popup2: null,
      secondaryPopup: null,
      notification: null,
      spTransition: '',
      modalTransition: '',
      containerStyle: {
        position: 'fixed',
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        zIndex: '99',
        pointerEvents: 'none',
        overflow: 'hidden',
      },
    };
  },
  computed: {
    spConditionalFade() {
      if (!this.secondaryPopup
      || this.secondaryPopup.withFade) return 'fade';

      return '';
    },
  },
  watch: {
    modal(newVal, oldVal) {
      // showing modal
      if (newVal && newVal.customStyle.transition) {
        this.modalTransition = newVal.customStyle.transition;
      } else if (newVal) {
        this.modalTransition = 'fade';
      }

      // hiding modal
      if (!newVal && oldVal.customStyle.transition) {
        this.modalTransition = oldVal.customStyle.transition;
      }
    },
    secondaryPopup(newVal, oldVal) {
      // showing secondary popup
      if (newVal && newVal.withFade) this.spTransition = 'fade';
      else if (newVal) this.spTransition = '';

      // hiding secondary popup
      if (!newVal && !oldVal.withFade) this.spTransition = '';
    },
  },
  methods: {
    showModal(modal) {
      this.modal = modal;
    },
    hideModal() {
      this.modal = null;
    },
    showModal2(modal) {
      this.modal2 = modal;
    },
    hideModal2() {
      this.modal2 = null;
    },
    handleClosePopup() {
      // TODO - Fix this if logic long term. Needs to be robust.
      if (this.secondaryPopup && this.popup2) {
        this.hidePopup2();
        return;
      }

      if (this.secondaryPopup) {
        this.hideSecondaryPopup();
        return;
      }

      if (this.popup2) {
        this.hidePopup2();
      } else {
        this.hidePopup();
      }
    },
    showTooltip(tooltip) {
      this.tooltip = tooltip;
    },
    hideTooltip() {
      this.tooltip = null;
    },
    showCommandWindow(anchor) {
      this.commandWindowAnchor = anchor;
    },
    hideCommandWindow() {
      this.commandWindowAnchor = null;
    },
    showSelectionMenu(context) {
      this.selection = context;
    },
    hideSelectionMenu() {
      this.selection = null;
    },
    showPopup(popup) {
      this.popup = popup;
      this.global.setShowingPopup(true);
    },
    hidePopup() {
      this.popup = null;
      this.global.setShowingPopup(false || !!this.popup2);
    },
    showPopup2(popup) {
      this.popup2 = popup;
      this.global.setShowingPopup(true);
    },
    hidePopup2() {
      this.popup2 = null;
      this.global.setShowingPopup(false || !!this.popup);
    },
    showSecondaryPopup(popup) {
      this.secondaryPopup = popup;
    },
    hideSecondaryPopup() {
      this.secondaryPopup = null;
    },
    showNotification(notification) {
      this.notification = notification;
    },
    hideNotification() {
      this.notification = null;
    },
  },
  mounted() {
    this.emitter.on('close-popup', this.handleClosePopup);
    this.emitter.on('show-modal', this.showModal);
    this.emitter.on('hide-modal', this.hideModal);
    this.emitter.on('show-modal-2', this.showModal2);
    this.emitter.on('hide-modal-2', this.hideModal2);
    this.emitter.on('show-tooltip', this.showTooltip);
    this.emitter.on('hide-tooltip', this.hideTooltip);
    this.emitter.on('show-command-window', this.showCommandWindow);
    this.emitter.on('hide-command-window', this.hideCommandWindow);
    this.emitter.on('show-selection-menu', this.showSelectionMenu);
    this.emitter.on('hide-selection-menu', this.hideSelectionMenu);
    this.emitter.on('show-popup', this.showPopup);
    this.emitter.on('hide-popup', this.hidePopup);
    this.emitter.on('show-popup-2', this.showPopup2);
    this.emitter.on('hide-popup-2', this.hidePopup2);
    this.emitter.on('show-secondary-popup', this.showSecondaryPopup);
    this.emitter.on('hide-secondary-popup', this.hideSecondaryPopup);
    this.emitter.on('show-notification', this.showNotification);
    this.emitter.on('hide-notification', this.hideNotification);
  },
  beforeUnmount() {
    this.emitter.off('close-popup', this.handleClosePopup);
    this.emitter.off('show-modal', this.showModal);
    this.emitter.off('hide-modal', this.hideModal);
    this.emitter.off('show-modal-2', this.showModal2);
    this.emitter.off('hide-modal-2', this.hideModal2);
    this.emitter.off('show-tooltip', this.showTooltip);
    this.emitter.off('hide-tooltip', this.hideTooltip);
    this.emitter.off('show-command-window', this.showCommandWindow);
    this.emitter.off('hide-command-window', this.hideCommandWindow);
    this.emitter.off('show-selection-menu', this.showSelectionMenu);
    this.emitter.off('hide-selection-menu', this.hideSelectionMenu);
    this.emitter.off('show-popup', this.showPopup);
    this.emitter.off('hide-popup', this.hidePopup);
    this.emitter.off('show-popup-2', this.showPopup2);
    this.emitter.off('hide-popup-2', this.hidePopup2);
    this.emitter.off('show-secondary-popup', this.showSecondaryPopup);
    this.emitter.off('hide-secondary-popup', this.hideSecondaryPopup);
    this.emitter.off('show-notification', this.showNotification);
    this.emitter.off('hide-notification', this.hideNotification);
  },
};
</script>

<style scoped>
  .fade-enter-active {
    animation: fade .2s ease-out;
  }

  .fade-leave-active {
    animation: fade .2s ease-in reverse;
  }

  .grow-enter-active {
    animation: grow .1s ease-out;
  }

  .grow-leave-active {
    animation: grow .1s ease-in reverse;
  }

  @keyframes fade {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }

  @keyframes grow {
    0% {
      transform: scale(0.95);
      opacity: 0.5;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }
</style>
