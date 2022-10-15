<template>
  <div @mouseover="mouseOver()" @mouseleave="mouseLeave()">
    <div :style="containerStyle">
      <div :style="backgroundStyle">
        <div :style="mainStyle">
          <div>{{ firstInitial() }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import * as constants from '@/utilities/constants';

export default {
  name: 'UserIcon',
  props: {
    user: Object,
    hasTooltip: {
      type: Boolean,
      default: false,
    },
    size: {
      type: Number,
      required: false,
    },
    overlap: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      defaultMainStyle: {
        boxSizing: 'content-box',
        borderRadius: '100%',
        overflow: 'hidden',
        textAlign: 'center',
        fontSize: '0.875rem',
        userSelect: 'none',
      },
    };
  },
  computed: {
    displayInList() {
      // TODO: use a better property here; basically don't style
      // the outer div if not in page header
      return !('activity' in this.user);
    },
    containerStyle() {
      // TODO: use a better property here; basically don't style
      // the outer div if not in page header
      if (this.displayInList && !this.overlap) {
        return {};
      }

      return {
        width: '23px',
        height: '23px',
        borderRadius: '23px',
        marginRight: '-5px',
        position: 'relative',
      };
    },
    backgroundStyle() {
      let boxShadow = this.appTheme.buttonBoxShadow;

      if (this.displayInList) {
        boxShadow = 'none';
      }

      return {
        borderRadius: '100%',
        background: this.appTheme.palette.neutral[0],
        boxShadow,
      };
    },
    blurIcon() {
      if (this.displayInList) return false;
      const d = new Date();
      const unix2DaysAgo = d.setDate(d.getDate() - 2) / 1000;
      const isMoreThan2DaysAgo = this.user.activity?.timeOfLastEvent < unix2DaysAgo;
      const isExitEvent = this.user.activity?.lastEventName === constants.EVENT_EXIT_PAGE;
      return isExitEvent || isMoreThan2DaysAgo;
    },
    mainStyle() {
      let opacity = '1';
      if (this.blurIcon) {
        opacity = '0.3';
      }

      let size = '21px';

      if (this.size) {
        size = `${this.size}px`;
      }

      return {
        ...this.defaultMainStyle,
        border: `1px solid ${this.appTheme.palette.neutral[900]}`,
        background: this.appTheme.palette.neutral[0],
        color: this.appTheme.palette.neutral[900],
        opacity,
        width: size,
        height: size,
        lineHeight: size,
      };
    },
  },
  methods: {
    firstInitial() {
      if (this.user.isFromDolphyn) return 'D';
      if (this.user.email == null || this.user.fname == null) return 'A';

      let initial = this.user.email.charAt(0);

      if (this.user.fname) {
        initial = this.user.fname.charAt(0);
      }

      return initial.toUpperCase();
    },
    mouseOver() {
      if (this.hasTooltip) {
        this.showTooltip();
      }
    },
    mouseLeave() {
      this.hideTooltip();
    },
    showTooltip() {
      if (this.user.isFromDolphyn) return;
      const payload = {
        anchor: this.$el.getBoundingClientRect(),
        from: 'top',
        name: 'UserIconTooltip',
        props: {
          user: this.user,
        },
      };

      this.emitter.emit('show-tooltip', payload);
    },
    hideTooltip() {
      if (this.hasTooltip) {
        this.emitter.emit('hide-tooltip');
      }
    },
    beforeUnmount() {
      this.hideTooltip();
    },
  },
};
</script>
