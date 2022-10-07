<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <div v-if="iconPath && title.length > 0" :style="iconContainerStyle">
      <Icon
        :src="iconPath"
        :isSecondary="true"
        :height='14'
        :width='14'
        :style="iconStyle"
      />
    </div>
    <div :style="titleStyle">{{ title }}</div>
    <div :style="logoContainerStyle">
      <Icon
        :src="logoIcon"
        :height='12'
        :width='12'
        :style="iconStyle"
        v-if="logoIcon"
      />
    </div>
    <TableHeaderResizer
      :columnIndex="columnIndex"
      :id="id"
      @click.stop=""
    />
  </div>
</template>

<script>
import Icon from '@/components/Common/Icon.vue';
import TableHeaderResizer from '@/components/Embeds/TableNew/TableHeaderResizer.vue';
import buttonMixin from '@/mixins/buttonMixin';

import githubLogo from '@/assets/logos/github.svg';

export default {
  name: 'TableHeaderButton',
  mixins: [buttonMixin],
  components: {
    Icon,
    TableHeaderResizer,
  },
  props: {
    title: String,
    iconPath: String,
    id: String,
    disabledOverride: {
      type: Boolean,
      default: false,
    },
    columnIndex: {
      type: Number,
    },
    logoIcon: String,
  },
  data() {
    return {
      hovering: false,
      active: false,
      defaultStyle: {
        position: 'relative',
        transition: 'background 20ms ease-in 0s',
        userSelect: 'none',
        cursor: 'pointer',
        width: '100%',
        height: '100%',
        padding: '0 8px',
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.2',
        fontSize: '0.875rem',
      },
      iconContainerStyle: {
        marginRight: '6px',
        display: 'flex',
        alignItems: 'center',
      },
      logoContainerStyle: {
        marginLeft: '6px',
        display: 'flex',
        alignItems: 'center',
        opacity: '0.8',
      },
      iconStyle: {
        userDrag: 'none',
        userSelect: 'none',
        flexShrink: '0',
      },
      titleStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        marginRight: 'auto',
        minWidth: '0px',
      },
      githubLogo,
    };
  },
  computed: {
    disabled() {
      return this.disabledOverride;
    },
    fontSize() {
      return '14px';
    },
    buttonStyle() {
      const style = {
        ...this.defaultStyle,
        color: this.appTheme.subtitleText,
        // background: this.appTheme.mainBackground,
      };

      if (this.disabled) {
        return {
          ...style,
          cursor: 'default',
        };
      }

      if (this.active) {
        return {
          ...style,
          background: this.appTheme.activeBackground,
        };
      } if (this.hovering) {
        return {
          ...style,
          background: this.appTheme.hoverBackground,
        };
      }
      return style;
    },
  },
  methods: {
  },
};
</script>

<style>
</style>
