<template>
  <div :style="rowStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
  >
    <div
      :style="{ display: 'flex', alignItems: 'stretch',
        height: '100%', flexGrow: 0, flexShrink: 0 }"
    >
      <div
        v-for="lev in levelsArray"
        :key="lev"
        :style="levelsStyle"
      >
      </div>
    </div>
    <div :style="iconContainerStyle" v-if="isComposite">
      <Icon :src="arrowIcon" :vProps="iconStyle" />
    </div>
    <div
      :style="buttonStyle"
      role="button"
      :draggable="true"
      @drag="handleDrag($event)"
      @dragstart="handleDragStart($event, blockId)"
      @dragend="handleDragEnd($event)"
    >
      <Grab v-if="minimal && !isSmall" :style="grabStyle" />
      <div :style="{ ...iconContainerStyle,
        alignSelf: 'flex-start', transform: 'translateY(1px)' }"
      >
        <Icon :src="icon" :isSecondary="true" :vProps="iconStyle" />
      </div>
      <div :style="kvContainerStyle" >
        <p :style="titleStyle">{{ title }}</p>
        <p :style="subtitleStyle" v-if="!minimal">{{ subtitle }}</p>
      </div>
      <slot name="delete"></slot>
    </div>
    <div :style="{ position: 'absolute', top: '5px', right: '4px' }" v-if="hovering && !minimal">
      <div :style="{ display: 'flex', gap: '4px', alignItems: 'center' }">
        <Button
          :leftIcon="{
            icon: copyIconToUse,
            iconSize: 14,
          }"
          @click.stop="copyContent()"
          @mousedown.stop=""
          @mouseup.stop=""
        />
        <Button :icon="enrichIcon"
          :style="hoverButtonStyle"
          :iconSize="14"
          :title="'Map'"
          @click.stop="mapTo($event)"
          @mousedown.stop=""
          @mouseup.stop=""
        />
      </div>
    </div>
  </div>
</template>

<script>
import Grab from '@/components/Common/Grab.vue';

import drag from '@/global/drag';
import copyIcon from '@/assets/icons/icon-copy.svg';
import checkIcon from '@/assets/icons/icon-check.svg';
import enrichIcon from '@/assets/icons/icon-enrich.svg';
import chevronRightIcon from '@/assets/icons/icon-chevron-right.svg';
import chevronDownIcon from '@/assets/icons/icon-chevron-down.svg';

import Icon from '../Icon.vue';
import Button from './Button.vue';

export default {
  name: 'SchemaButton',
  emits: ['did-mouse-hover', 'toggled-arrow', 'map-to'],
  components: {
    Icon,
    Button,
    Grab,
  },
  props: {
    title: String,
    subtitle: String,
    icon: String,
    level: {
      type: Number,
      default: 0,
    },
    isComposite: {
      type: Boolean,
      default: false,
    },
    isArray: {
      type: Boolean,
      default: false,
    },
    isOpen: {
      type: Boolean,
      default: false,
    },
    minimal: {
      type: Boolean,
      default: false,
    },
    isSmall: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      copyIconToUse: copyIcon,
      harmfulColor: 'rgba(238, 82, 83, 1.0)',
      hovering: this.highlighting,
      active: false,
      defaultIconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      defaultIconStyle: {
        height: '18px',
        width: '18px',
        flexShrink: '0',
      },
      kvContainerStyle: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '4px',
        height: '100%',
        minWidth: '0px',
      },
      defaultTextContainerStyle: {
        marginRight: '14px',
        flex: '1 1 auto',
      },
      defaultSubtitleStyle: {
        overflowWrap: 'break-word',
        hyphens: 'auto',
        '-webkit-hyphens': 'auto',
        minWidth: '0',
        fontSize: '14px',
        margin: '0',
        flexGrow: 0,
        flexShrink: 1,
        maxWidth: '250px',
      },
      shortcutContainerStyle: {
        marginLeft: 'auto',
        marginRight: '14px',
        flexShrink: '0',
      },
      defaultShortcutStyle: {
        fontSize: '0.75rem',
        whiteSpace: 'nowrap',
      },
      defaultHoverButtonStyle: {
        height: '28px',
        padding: '0 6px',
      },
      grabStyle: {
      },
      copyIcon,
      checkIcon,
      enrichIcon,
      chevronRightIcon,
      chevronDownIcon,
    };
  },
  watch: {
    highlighting(val) {
      this.hovering = val;
    },
  },
  computed: {
    levelsArray() {
      return Array.from(Array(this.level).keys());
    },
    arrowIcon() {
      if (this.isOpen) return this.chevronDownIcon;
      return this.chevronRightIcon;
    },
    rowStyle() {
      const style = {
        display: 'inline-flex',
        alignItems: 'center',
        position: 'relative',
      };
      if (this.isComposite) {
        style.cursor = 'pointer';
      }
      return style;
    },
    buttonStyle() {
      let minHeight = '32px';
      let padding = '4px 8px 4px 6px';
      let marginTop = '4px';
      let marginBottom = '4px';
      let border = `1px solid ${this.appTheme.palette.neutral[100]}`;
      if (this.isSmall) {
        minHeight = '32px';
        padding = '4px 8px 4px 6px';
        marginTop = '0px';
        marginBottom = '0px';
        border = `1px solid ${this.appTheme.subtitleText}`;
      }

      const style = {
        display: 'flex',
        alignItems: 'center',
        transition: 'background 20ms ease-in 0s',
        userSelect: 'none',
        // whiteSpace: 'nowrap',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        // width: 'fit-content',
        maxWidth: '100%',
        minHeight,
        gap: '4px',
        padding,
        color: this.appTheme.palette.neutral[900],
        border,
        borderRadius: '6px',
        marginBottom,
        marginTop,
        minWidth: '0',
        flexGrow: 0,
        flexShrink: 1,
      };

      if (this.minimal) {
        style.cursor = '-webkit-grab';
      }

      if (this.active) {
        return {
          ...style,
          background: this.rgbWithOpacity(this.appTheme.palette.primary[500], this.activeOpacity),
          border: `1px solid ${this.appTheme.palette.primary[500]}`,
        };
      } if (this.hovering) {
        return {
          ...style,
          background: this.rgbWithOpacity(this.appTheme.palette.primary[500], this.hoverOpacity),
          border: `1px solid ${this.appTheme.palette.primary[500]}`,
        };
      }
      return style;
    },
    iconContainerStyle() {
      const style = {
        ...this.defaultIconContainerStyle,
        flexShrink: '0',
        height: '18px',
        width: '18px',
        borderRadius: '4px',
      };

      return style;
    },
    iconStyle() {
      if (this.isSmall) {
        return {
          height: 16,
          width: 16,
        };
      }
      return {
        height: 16,
        width: 16,
      };
    },
    textContainerStyle() {
      let inset = 8;
      if (!this.icon) {
        inset = 14;
      }

      return {
        ...this.defaultTextContainerStyle,
        marginLeft: `${inset}px`,
      };
    },
    subtitleStyle() {
      const style = {
        ...this.defaultSubtitleStyle,
        color: this.appTheme.subtitleText,
        opacity: 1,
      };

      if (this.hovering) {
        style.opacity = 0;
      }

      return style;
    },
    titleStyle() {
      let fontSize = '0.875rem';
      let padding = null;
      if (this.isSmall) {
        fontSize = '0.875rem !important';
        padding = '0px !important';
      }
      return {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        fontWeight: 500,
        minWidth: '0',
        margin: '0',
        flexGrow: 0,
        flexShrink: 0,
        maxWidth: '250px',
        fontSize,
        padding,
      };
    },
    levelsStyle() {
      let height = '40px';
      if (this.isSmall) {
        // height = '20px';
        height = '40px';
      }
      return {
        height,
        width: '1px',
        borderLeft: `1px solid ${this.appTheme.palette.neutral[100]}`,
        margin: '0px 6px 0px 8px',
      };
    },
    hoverButtonStyle() {
      return {
        ...this.defaultHoverButtonStyle,
      };
    },
  },
  methods: {
    handleDrag(evt) {
      drag.handleDrag(evt);
    },
    handleDragStart(evt) {
      evt.dataTransfer.setData('itemId', 'id goes here');
      evt.dataTransfer.setData('title', this.title);
      evt.dataTransfer.setData('subtitle', this.subtitle);
      evt.dataTransfer.setData('icon', this.icon);
      drag.handleDragStart(evt, false);
    },
    handleDragEnd(evt) {
      drag.handleDragEnd(evt);
      this.active = false;
      this.hovering = false;
    },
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
      if (!this.isComposite) return;
      this.$emit('toggled-arrow');
    },
    mapTo(event) {
      this.$emit('map-to', event);
    },
    copyContent() {
      this.copyIconToUse = this.checkIcon;
      window.setTimeout(() => {
        this.copyIconToUse = this.copyIcon;
      }, 1000);
      navigator.clipboard.writeText(this.subtitle).then(() => {
        // console.log('Async: Copying to clipboard was successful!');
      }, () => {
        // console.log('Async: Could not copy text: ');
      });
    },
  },
};
</script>

<style>
</style>
