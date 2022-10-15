<template>
  <div :style="modalStyle">
    <div>
      <div :style="containerStyle">
        <div :style="dialogStyle">{{ notification.text }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Notification',
  props: {
    notification: Object,
  },
  data() {
    return {
      modalStyle: {
        pointerEvents: 'auto',
        position: 'relative',
        zIndex: '0',
      },
      defaultContainerStyle: {
        position: 'fixed',
        left: '0px',
        width: '100%',
        display: 'flex',
      },
      defaultDialogStyle: {
        borderRadius: '4px',
        padding: '6px 12px',
        margin: '0px auto',
        fontSize: '0.875rem',
        display: 'flex',
        alignItems: 'center',
      },
    };
  },
  computed: {
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        top: '24px',
        opacity: '1',
      };
    },
    dialogStyle() {
      let color = this.appTheme.palette.neutral[0];
      let fontWeight = '500';

      if (this.notification.isError) {
        color = 'rgba(238, 82, 83, 1.0)';
        fontWeight = '600';
      }

      return {
        ...this.defaultDialogStyle,
        background: this.appTheme.palette.neutral[900],
        boxShadow: 'var(--shadow-elevation-medium)',
        color,
        fontWeight,
      };
    },
  },
  methods: {
    prepareToHide() {
      if (this.notification.persistent) return;

      let hangTime = 4000;
      if (this.notification.hangTime) {
        hangTime = this.notification.hangTime;
      }

      setTimeout(() => {
        this.hideNotification();
      }, hangTime);
    },
  },
  mounted() {
    this.$store.dispatch('misc/setShowingNotification', true);
    this.prepareToHide();
  },
  beforeUnmount() {
    this.$store.dispatch('misc/setShowingNotification', false);
  },
};
</script>
