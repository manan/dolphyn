<template>
  <div
    :style="containerStyle"
    class="input-container"
  >
    <input
      v-model="localValue"
      :style="inputStyle"
      :spellcheck="spellcheck"
      :placeholder="placeholder"
      @keyup.enter="didEnter"
      @blur="didBlur"
      @keydown.esc="clearInputViaEscape"
      :type="inputType"
      ref="input"
    />
    <div
      :style="infoIconContainerStyle"
      v-if="showInfoIcon"
      @click.stop="hideText = !hideText"
    >
      <Button :leftIcon="{ icon: infoIconToUse }" />
    </div>
    <div role="button"
      :style="closeButtonStyle"
      class="icon-btn"
      v-if="hasCloseButton && showInputClose"
      @click.stop="clearInput"
    >
      <MdCloseCircleIcon />
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable prefer-destructuring */
import Button from '@/components/Common/Button/Button.vue';
import MdCloseCircleIcon from 'vue-ionicons/dist/md-close-circle.vue';
import infoIcon from '@/assets/icons/icon-info.svg';
import hideIcon from '@/assets/icons/icon-hide.svg';
import showIcon from '@/assets/icons/icon-show.svg';

export default {
  name: 'Input',
  emits: ['update:modelValue', 'did-enter', 'did-blur'],
  components: {
    MdCloseCircleIcon,
    Button,
  },
  props: {
    width: Number,
    height: {
      type: Number,
      default: 32,
    },
    spellcheck: {
      type: Boolean,
      default: false,
    },
    placeholder: String,
    fontSize: {
      type: Number,
      default: 14,
    },
    focused: {
      type: Boolean,
      default: false,
    },
    selected: {
      type: Boolean,
      default: false,
    },
    modelValue: String,
    hasCloseButton: {
      type: Boolean,
      default: false,
    },
    valueIsErroneous: {
      type: Boolean,
      default: false,
    },
    clearInputOnEscape: {
      type: Boolean,
      default: false,
    },
    isPassword: {
      type: Boolean,
      default: false,
    },
    hasInfoIcon: {
      type: Boolean,
      default: false,
    },
    isTransparent: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    localValue: {
      get() {
        // return this.modelValue;
        // return this.localValueBackup;
        if (this.modelValue?.length === 0) return this.localValueBackup;
        return this.modelValue;
      },
      set(value) {
        if (value.length > 0) {
          this.showInputClose = true;
        } else {
          this.showInputClose = false;
        }
        this.localValueBackup = value;
        this.$emit('update:modelValue', value);
      },
    },
    infoIconToUse() {
      if (this.hideText) return this.showIcon;
      return this.hideIcon;
    },
    showInfoIcon() {
      return (this.hasInfoIcon || this.isPassword) && !this.hasCloseButton;
    },
    inputType() {
      return this.hideText ? 'password' : 'text';
    },
    containerStyle() {
      let width = '100%';
      if (this.width) {
        width = `${this.width}px`;
      }

      let background = this.appTheme.inputBackground;
      let boxShadow = this.boxShadow;

      if (this.isTransparent) {
        background = 'transparent';
        boxShadow = 'none';
      }

      return {
        ...this.defaultContainerStyle,
        height: `${this.height}px`,
        fontSize: `${this.fontSize}px`,
        color: this.appTheme.headingText,
        background,
        boxShadow,
        width,
      };
    },
    closeButtonStyle() {
      return {
        ...this.defaultCloseButtonStyle,
        fill: this.appTheme.svgButtonBackground,
        '--fillActive': this.appTheme.svgButtonActiveBackground,
      };
    },
    infoIconContainerStyle() {
      return {
        position: 'absolute',
        display: 'flex',
        cursor: 'pointer',
        top: '50%',
        right: '8px',
        transform: 'translateY(-50%)',
      };
    },
    boxShadow() {
      // const blueShadowOne = this.rgbWithOpacity(this.appTheme.primaryColor, 0.7);
      // const blueShadowTwo = this.rgbWithOpacity(this.appTheme.primaryColor, 0.4);

      const errorShadowOne = this.rgbWithOpacity(this.appTheme.colors.red, 0.7);
      const errorShadowTwo = this.rgbWithOpacity(this.appTheme.colors.red, 0.4);

      if (this.valueIsErroneous) {
        return `${errorShadowOne} 0px 0px 0px 1px inset, ${errorShadowTwo} 0px 0px 0px 2px`;
      }

      // return `${blueShadowOne} 0px 0px 0px 1px inset, ${blueShadowTwo} 0px 0px 0px 2px`;
      return this.appTheme.inputBoxShadow;
    },
    blueShadow() {
      const blueShadowOne = this.rgbWithOpacity(this.appTheme.primaryColor, 0.7);
      const blueShadowTwo = this.rgbWithOpacity(this.appTheme.primaryColor, 0.4);

      if (this.isTransparent) return 'none';

      return `${blueShadowOne} 0px 0px 0px 1px inset, ${blueShadowTwo} 0px 0px 0px 2px`;
    },
    subtitleText() {
      return this.appTheme.subtitleText;
    },
  },
  watch: {
    localValue(newV, oldV) {
      if (newV === this.modelValue && oldV === '') {
        this.setupComplete = true;
      }
    },
    setupComplete(newVal) {
      if (newVal) {
        this.handleFocusAndSelection();
      }
    },
    focused() {
      if (this.focused) {
        this.$refs.input.focus();
      }
    },
  },
  data() {
    return {
      localValueBackup: '',
      hideText: false,
      color: 'red',
      setupComplete: false,
      showInputClose: false,
      defaultContainerStyle: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.5',
        borderRadius: '6px',
        padding: '4px 6px',
        cursor: 'text',
      },
      inputStyle: {
        position: 'relative',
        font: 'inherit',
        color: 'inherit',
        fontSize: 'inherit',
        border: '0',
        background: 'none',
        width: '100%',
        padding: '0',
        resize: 'none',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        flexGrow: '1',
      },
      defaultCloseButtonStyle: {
        position: 'absolute',
        display: 'flex',
        cursor: 'pointer',
        top: '50%',
        right: '10px',
        transform: 'translateY(-50%)',
      },
      infoIcon,
      hideIcon,
      showIcon,
    };
  },
  methods: {
    didEnter() {
      this.$emit('did-enter', this.localValue);
    },
    didBlur() {
      this.$emit('did-blur', this.localValue);
    },
    clearInput() {
      // console.log('okk');
      this.localValue = '';
    },
    clearInputViaEscape(event) {
      if (!this.clearInputOnEscape) return;
      if (this.localValue !== '') {
        event.stopPropagation();
        this.clearInput();
      }
    },
    handleFocusAndSelection() {
      if (this.focused) {
        this.$refs.input?.focus();
      }
      if (this.selected) {
        this.$refs.input?.select();
      }
    },
  },
  created() {
    this.hideText = this.isPassword;
    this.localValueBackup = this.modelValue;
  },
  mounted() {
    this.handleFocusAndSelection();
  },
};
</script>

<style scoped>
.input-container:focus-within {
  box-shadow: v-bind(blueShadow) !important;
}

input:focus {
  outline: 0;
}

input::placeholder {
  color: v-bind(subtitleText);
}

.icon-btn .ion {
  display: flex;
}
.icon-btn:active {
  fill: var(--fillActive);
}
</style>
