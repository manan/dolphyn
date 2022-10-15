<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <div :style="iconContainerStyle">
      <UserIcon :user="item" :size="18" />
    </div>
    <div :style="userNameStyle">{{ fullName }}</div>
  </div>
</template>

<script>
import UserIcon from '@/components/Common/User/UserIcon.vue';

export default {
  name: 'UserContextMenuButton',
  emits: ['did-mouse-hover'],
  components: {
    UserIcon,
  },
  props: {
    item: {
      type: Object,
      required: true,
    },
    index: {
      type: Number,
      required: false,
    },
    highlighting: {
      type: Boolean,
      default: false,
      required: false,
    },
  },
  data() {
    return {
      hovering: this.highlighting,
      active: false,
      defaultStyle: {
        transition: 'background 20ms ease-in 0s',
        userSelect: 'none',
        cursor: 'pointer',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        minHeight: '28px',
      },
      iconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '14px',
      },
      defaultUserNameStyle: {
        marginLeft: '8px',
        marginRight: '14px',
        flex: '1 1 auto',
        whiteSpace: 'no-wrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
    };
  },
  computed: {
    buttonStyle() {
      if (this.active) {
        return {
          ...this.defaultStyle,
          background: this.appTheme.palette.neutral[100],
        };
      } if (this.hovering) {
        return {
          ...this.defaultStyle,
          background: this.appTheme.palette.neutral[50],
        };
      }
      return this.defaultStyle;
    },
    userNameStyle() {
      return {
        ...this.defaultUserNameStyle,
        color: this.appTheme.palette.neutral[900],
      };
    },
    fullName() {
      return `${this.item.fname} ${this.item.lname}`;
    },
  },
  watch: {
    highlighting(val) {
      this.hovering = val;
    },
  },
  methods: {
    mouseOver() {
      this.hovering = true;
      this.$emit('did-mouse-hover', this.index);
    },
    mouseLeave() {
      this.hovering = false;
    },
    mouseDown() {
      this.active = true;
    },
    mouseUp() {
      this.active = false;
    },
  },
};
</script>

<style>
</style>
