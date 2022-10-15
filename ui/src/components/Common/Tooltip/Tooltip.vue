<template>
  <div :style="baseStyle">
    <div :style="anchorStyle">
      <div :style="elStyle" />
      <div :style="absParentStyle">
        <div :style="containerStyle" ref="container">
          <div :style="tooltipStyle">
            <div v-if="tooltip.title">
              <div v-if="tooltip.title">{{ tooltip.title }}</div>
              <div v-if="tooltip.subtitle" :style="subtitleStyle">{{ tooltip.subtitle }}</div>
            </div>
            <!-- <component v-else :is="customTooltip" :propsData="tooltip.props" /> -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */

export default {
  name: 'Tooltip',
  props: {
    tooltip: Object,
  },
  data() {
    return {
      leftOffset: 0,
      baseStyle: {
        pointerEvents: 'auto',
        position: 'relative',
      },
      defaultTtStyle: {
        display: 'flex',
        position: 'relative',
        alignItems: 'center',
        borderRadius: '4px',
        maxWidth: 'calc(100vw - 24px)',
        boxShadow: 'rgba(0, 0, 0, 0.3) 0px 1px 4px',
        overflow: 'hidden',
        padding: '4px 8px',
        fontSize: '0.75rem',
        lineHeight: '1.5',
        // fontWeight: '500',
        fontWeight: '500',
        whiteSpace: 'nowrap',
      },
      defaultAbsParentStyle: {
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      },
    };
  },
  computed: {
    customTooltip() {
      const components = {
      };

      return components[this.tooltip.name];
    },
    anchorStyle() {
      return {
        position: 'fixed',
        pointerEvents: 'none',
        top: `${this.tooltip.anchor.top}px`,
        left: `${this.tooltip.anchor.left}px`,
      };
    },
    elStyle() {
      return {
        height: `${this.tooltip.anchor.height}px`,
        width: `${this.tooltip.anchor.width}px`,
      };
    },
    absParentStyle() {
      if (this.tooltip.from === 'bottom') {
        return {
          ...this.defaultAbsParentStyle,
          alignItems: 'center',
          justifyContent: 'flex-end',
        };
      } if (this.tooltip.from === 'left') {
        return {
          ...this.defaultAbsParentStyle,
          justifyContent: 'center',
          alignItems: 'flex-start',
        };
      } if (this.tooltip.from === 'right') {
        return {
          ...this.defaultAbsParentStyle,
          justifyContent: 'center',
          alignItems: 'flex-end',
        };
      }

      return {
        ...this.defaultAbsParentStyle,
        alignItems: 'center',
        justifyContent: 'flex-start',
      };
    },
    containerStyle() {
      const style = {
        position: 'relative',
        pointerEvents: 'none',
      };
      style[this.tooltip.from] = '100%';
      return style;
    },
    tooltipStyle() {
      let transform = {};
      if (this.tooltip.from === 'top' || this.tooltip.from === 'bottom') {
        transform = {
          flexDirection: 'column',
          transformOrigin: `50% ${this.tooltip.from}`,
          left: `${this.leftOffset}px`,
        };
      } else if (this.tooltip.from === 'left') {
        transform = {
          flexDirection: 'row-reverse',
          transformOrigin: 'left 50%',
          top: '0px',
        };
      } else if (this.tooltip.from === 'right') {
        transform = {
          flexDirection: 'row',
          transformOrigin: 'right 50%',
          top: '0px',
        };
      }

      transform[this.tooltip.from] = '6px';

      return {
        ...this.defaultTtStyle,
        ...transform,
        background: this.tooltip.lightBackground ? this.appTheme.palette.neutral[0] : this.appTheme.palette.neutral[900],
        color: this.appTheme.palette.neutral[0],
      };
    },
    subtitleStyle() {
      return {
        color: this.appTheme.palette.neutral[300],
      };
    },
  },
  methods: {
    absRect() {
      const rect = this.$refs.container.getBoundingClientRect();
      if (rect.left + rect.width > window.innerWidth) {
        this.leftOffset = window.innerWidth - (rect.left + rect.width) - 12;
      }
    },
  },
  mounted() {
    this.absRect();
  },
};
</script>
