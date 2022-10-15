<template>
  <div :style="containerStyle">
    <div :style="innerContainerStyle">
      <div :style="textContainerStyle">
        <div :style="titleStyle" v-if="config.title">{{ config.title }}</div>
        <div :style="optionalStyle">{{ subtitleText }}</div>
      </div>
      <slot name="control" :style="controlContainerStyle"></slot>
    </div>
    <div :style="helpContainerStyle">
      <p :style="helpStyle" v-if="config.help">{{ config.help }}</p>
    </div>
    <div :style="{ ...helpContainerStyle, marginLeft: '4px' }" v-if="config.error">
      <p :style="errorStyle">{{ config.error }}</p>
    </div>
    <div :style="{ ...helpContainerStyle, marginLeft: '4px' }" v-if="errorForced.length > 0">
      <p :style="errorStyle">{{ errorForced }}</p>
    </div>
  </div>
</template>
<script>

export default {
  name: 'IntegrationFormItem',
  emits: ['did-mouse-hover'],
  components: {
  },
  props: {
    config: Object,
    errorForced: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      harmfulColor: 'rgba(238, 82, 83, 1.0)',
      active: false,
      defaultStyle: {
        display: 'flex',
        flexDirection: 'column',
        transition: 'background 20ms ease-in 0s',
        userSelect: 'none',
        fontSize: '14px',
        width: '100%',
      },
      defaultInnerContainerStyle: {
        display: 'flex',
        flexDirection: 'column',
      },
      textContainerStyle: {
        flex: '1 1 auto',
        minWidth: '0px',
        marginBottom: '6px',
        display: 'flex',
        alignItems: 'center',
      },
      titleStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      controlContainerStyle: {
        width: '100%',
        maxWidth: 'unset',
      },
      helpContainerStyle: {
        flex: '1 1 auto',
        minWidth: '0px',
        marginTop: '2px',
      },
      defaultHelpStyle: {
        display: '-webkit-box',
        margin: '0',
        overflow: 'hidden',
        fontSize: '12px',
      },
    };
  },
  computed: {
    subtitleText() {
      if (this.config.subTitle) return this.config.subTitle;

      const parameters = [];
      if (!this.config.isRequired) {
        parameters.push('Optional');
      }
      const minimum = this.config.constraints?.minimum;
      const maximum = this.config.constraints?.maximum;
      if (minimum && maximum) {
        parameters.push(`Between ${minimum} and ${maximum}`);
      } else if (minimum && !maximum) {
        parameters.push(`Greater than ${minimum}`);
      } else if (!minimum && maximum) {
        parameters.push(`Less than ${maximum}`);
      }
      return (parameters.length ? '— ' : '') + parameters.join(', ');
    },
    containerStyle() {
      return {
        ...this.defaultStyle,
        color: this.appTheme.palette.neutral[900],
      };
    },
    innerContainerStyle() {
      if (this.config.type === 'boolean') {
        return {
          ...this.defaultInnerContainerStyle,
          flexDirection: 'row',
        };
      }

      return this.defaultInnerContainerStyle;
    },
    helpStyle() {
      return {
        ...this.defaultHelpStyle,
        '-webkit-box-orient': 'vertical',
        '-webkit-line-clamp': 10, // max lines for help text
        color: this.appTheme.subtitleText,
      };
    },
    errorStyle() {
      return {
        ...this.defaultHelpStyle,
        '-webkit-box-orient': 'vertical',
        '-webkit-line-clamp': 10, // max lines for help text
        color: this.appTheme.colors.red,
      };
    },
    optionalStyle() {
      return {
        ...this.helpStyle,
        marginLeft: '6px',
      };
    },
  },
  methods: {
  },
};
</script>

<style>
</style>
