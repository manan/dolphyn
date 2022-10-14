<template>
  <div :style="containerStyle">
    <div role="button" :style="toggleStyle">
      <div :style="rollerStyle">
        <div :style="pinStyle" ref="togglePin" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Toggle',
  components: {
  },
  props: {
    isOn: Boolean,
  },
  data() {
    return {
      containerStyle: {
        display: 'flex',
        alignItems: 'center',
        flexShrink: '0',
        marginLeft: '8px',
      },
      toggleStyle: {
        userSelect: 'none',
        transition: 'background 20ms ease-in 0s',
        cursor: 'pointer',
        borderRadius: '44px',
      },
      defaultRollerStyle: {
        display: 'flex',
        flexShrink: '0',
        height: '14px',
        width: '26px',
        borderRadius: '44px',
        padding: '2px',
        boxSizing: 'content-box',
        transition: 'background 200ms ease 0s, box-shadow 200ms ease 0s',
      },
      defaultPinStyle: {
        width: '14px',
        height: '14px',
        borderRadius: '44px',
        background: 'white',
        transition: 'transform 200ms ease-out 0s, background 200ms ease-out 0s',
        transform: 'translateX(0px) translateY(0px)',
      },
    };
  },
  computed: {
    pinStyle() {
      if (!this.isOn) {
        return this.defaultPinStyle;
      }

      return {
        ...this.defaultPinStyle,
        transform: 'translateX(12px) translateY(0px)',
      };
    },
    rollerStyle() {
      if (!this.isOn) {
        return {
          ...this.defaultRollerStyle,
          background: this.appTheme.palette.neutral[50],
        };
      }

      return {
        ...this.defaultRollerStyle,
        // background: '#0abde3',
        background: this.appTheme.palette.primary[500],
      };
    },
  },
  methods: {
  },
};
</script>

<style>
</style>
