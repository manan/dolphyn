<template>
  <div>
    <div :style="containerStyle">
      <input
        :style="inputStyle"
        :placeholder="placeholderVal"
        spellcheck="false"
        ref="input"
        @keyup.enter.stop="handleKeyupEnter"
        v-model="nameVal"
        class="input-container"
      />
    </div>
  </div>

</template>

<script>
/* eslint-disable no-param-reassign */
/* eslint-disable max-len */

export default {
  name: 'GetInput',
  components: {
  },
  emits: ['did-enter'],
  props: {
    vProps: Object,
  },
  data() {
    return {
      nameVal: (this.vProps.defaultName ?? ''),
      defaultContainerStyle: {
        width: '320px',
        height: '100%',
        minWidth: '180px',
        display: 'flex',
        alignItems: 'center',
        fontSize: '0.875rem',
        padding: '8px 8px',
      },
      defaultInputStyle: {
        width: '100%',
        maxWidth: '100%',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        flexGrow: '1',
        fontFamily: 'Inter',
        fontSize: '14px',
        lineHeight: '1.5',
        padding: '4px 10px',
        // boxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px inset, rgba(15, 15, 15, 0.1) 0px 1px 1px inset',
        cursor: 'text',
        position: 'relative',
        border: '0',
        outline: '0',
      },
    };
  },
  computed: {
    blueFocus() {
      const blueShadowOne = this.rgbWithOpacity(this.appTheme.palette.primary[500], 0.7);
      const blueShadowTwo = this.rgbWithOpacity(this.appTheme.palette.primary[500], 0.4);

      return `${blueShadowOne} 0px 0px 0px 1px inset, ${blueShadowTwo} 0px 0px 0px 2px`;
    },
    placeholderVal() {
      return this.vProps.placeholder ?? 'Enter value';
    },
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        color: this.appTheme.palette.neutral[900],
        background: this.appTheme.palette.neutral[0],
      };
    },
    inputStyle() {
      return {
        ...this.defaultInputStyle,
        color: this.appTheme.palette.neutral[900],
        background: this.appTheme.palette.neutral[0],
      };
    },
  },
  methods: {
    handleKeyupEnter() {
      this.emitter.emit('did-enter-input', {
        ...this.vProps,
        id: this.vProps.id,
        name: this.nameVal,
      });
      this.exit();
    },
    getCleanValue(name) {
      // If they try and save as empty name
      if (name.length <= 0) return (this.vProps.defaultName ?? '');
      return name;
    },
    exit() {
      if (this.vProps.inPopup) {
        this.hidePopup();
      }
    },
  },
  mounted() {
    this.$refs.input.select();
    this.nameVal = (this.vProps.defaultName ?? '');
  },
  beforeUnmount() {
    // this.emitter.emit('did-exit-input', {
    //   ...this.vProps,
    //   id: this.vProps.id,
    //   name: this.nameVal,
    // });
  },
};
</script>

<style scoped>
.input-container:focus {
  box-shadow: v-bind(blueFocus) !important;
}
</style>
