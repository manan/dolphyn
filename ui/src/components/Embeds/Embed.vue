<template>
  <div
    :style="containerStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    ref="embed"
  >
    <div :style="outputParentStyle">
      <component :is="componentFor(lookupKey)" v-bind="propsForComponent(lookupKey)" />
    </div>
    <transition name="fade">
      <div :style="moreMenuStyle" v-show="showEmbedMenu && hasEditPermissions">
        <Button
          :leftIcon="{
            icon: moreIcon,
          }"
          @click="contextMenu($event)"
          v-if="showEmbedMenu && hasEditPermissions"
        />
      </div>
    </transition>
    <div :style="helpContainerStyle" v-if="showHelp">
      <a
        target="_blank"
        :href="helpUrl"
        :style="aStyle"
      >
        <Button :leftIcon="{ icon: helpIcon }" />
      </a>
    </div>
    <div v-if="isSelected" :style="haloStyle" />
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable function-paren-newline */

import { mapGetters } from 'vuex';
import * as blocks from '@/utilities/blocks';
import * as commandWindow from '@/utilities/commandWindow';

import Button from '@/components/Common/Button/Button.vue';

import helpIcon from '@/assets/icons/icon-help.svg';
import moreIcon from '@/assets/icons/icon-more.svg';

import * as definitions from '@/logic/definitions/components';

import RichTextEmbed from './RichTextEmbed.vue';
import InputParameterEmbed from './InputParameterEmbed.vue';
import ActionButtonEmbed from './ActionButtonEmbed.vue';
import Table from './Table/Table.vue';

export default {
  name: 'Embed',
  components: {
    Button,
  },
  props: {
    pageId: {
      type: String,
    },
    keyOverride: {
      type: Boolean,
      default: false,
    },
    blockSelected: {
      type: Boolean,
      default: false,
    },
    blockActive: {
      type: Boolean,
      default: false,
    },
    runId: {
      type: String,
    },
  },
  data() {
    // TODO: adjust margin-bottom as and when an embed doesnt require
    // a blank line in CM. 25 = 21px (line height) + 4px
    return {
      title: '',
      hovering: false,
      showingEmbedMoreMenu: false,
      containerStyleDefault: {
        display: 'flex',
        flexDirection: 'column',
        flexGrow: '1',
        position: 'relative',
        overflow: 'hidden',
        // overflow: 'visible',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      },
      defaultOutputParentStyle: {
        width: '100%',
        // height: '100%',
        borderRadius: '4px',
        cursor: 'default',
        padding: '0',
      },
      defaultMoreMenuStyle: {
        position: 'absolute',
        height: '30px',
        top: '-2px',
        right: '0px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        fontFamily: 'Inter',
      },
      defaultTitleStyle: {
        // width: '100%',
        width: 'fit-content',
        maxWidth: '100%',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        padding: '6px 0',
        paddingLeft: '2px',
        cursor: 'text',
      },
      reusableEmbedStyle: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        gap: '10px',
        alignItems: 'baseline',
        // alignItems: 'center',
      },
      helpContainerStyle: {
        marginLeft: 'auto',
        marginRight: '14px',
        flexShrink: '0',
        position: 'absolute',
        bottom: '4px',
        right: '-8px',
        // top: '4px',
        // right: '12px',
      },
      aStyle: {
        display: 'block',
        cursor: 'pointer',
        textDecoration: 'none',
        userSelect: 'none',
      },
      haloStyle: {
        position: 'absolute',
        pointerEvents: 'none',
        inset: '0px',
        zIndex: '81',
        opacity: '1',
        background: 'rgba(46, 170, 220, 0.2)',
      },
      ro: null,
      helpIcon,
      moreIcon,
    };
  },
  computed: {
    hasRunId() {
      return this.runId != null;
    },
    page() {
      return this.pageObject(this.pageId, this.runId);
    },
    helpUrl() {
      return this.docs.embed.apis;
    },
    showHelp() {
      return false;
    },
    titleVuex() {
      return this.page?.properties?.title ?? '';
    },
    lookupKey() {
      if (this.pageType === 'embed') return this.pageSubtype;
      return this.pageType;
    },
    outputs() {
      return this.page?.properties?.outputs ?? {};
    },
    timestamps() {
      return this.page?.timestamps ?? {};
    },
    pageType() {
      return this.page?.pageType ?? '';
    },
    pageSubtype() {
      return this.page?.pageSubtype ?? '';
    },
    hasEditPermissions() {
      return this.permissions.embeds.edit && !this.hasRunId;
    },
    showEmbedMenu() {
      return (this.hovering || this.showingEmbedMoreMenu) && !this.isRichText; // don't show for rich text
    },
    isRichText() {
      return definitions.isRichText(this.page);
    },
    isActionButton() {
      return definitions.isActionButton(this.page);
    },
    isInputParameter() {
      return definitions.isInput(this.page);
    },
    isTable() {
      return definitions.isTable(this.page);
    },
    isChart() {
      return definitions.isChart(this.page);
    },
    isSelected() {
      return this.selectedDropIns.includes(this.pageId);
    },
    containerStyle() {
      const tempStyle = {
        ...this.containerStyleDefault,
      };
      if (this.isRichText) {
        tempStyle.overflow = 'visible';
      }
      return tempStyle;
    },
    statusStyle() {
      return {
        color: this.appTheme.redText,
      };
    },
    moreMenuStyle() {
      return {
        ...this.defaultMoreMenuStyle,
        color: this.appTheme.subtitleText,
      };
    },
    markerStyle() {
      return {
        ...this.defaultMoreMenuStyle,
        color: this.appTheme.subtitleText,
        top: 'unset',
        bottom: '0px',
      };
    },
    outputParentStyle() {
      // let background = this.appTheme.accentBackground;
      let background = null;

      if (this.isRichText) {
        // background = this.appTheme.tags.blue;
        background = null;
      }

      return {
        ...this.defaultOutputParentStyle,
        background,
      };
    },
    titleStyle() {
      return {
        ...this.defaultTitleStyle,
        caretColor: this.appTheme.headingText,
        color: this.appTheme.subtitleText,
        '--placeholder-color': this.appTheme.newPropertyText,
      };
    },
    ...mapGetters('modernPages', ['configArray', 'pageObject']),
    ...mapGetters('editor', ['selectedDropIns']),
  },
  watch: {
    titleVuex() {
      if (this.titleVuex === this.title) return;
      this.title = this.titleVuex;
    },
  },
  methods: {
    updateTitle() {
      if (this.$refs?.title?.innerText === this.page.properties?.title) return;

      this.title = this.$refs?.title?.innerText ?? 'Untitled';
      this.$store.dispatch('modernPages/updateProperties', {
        pageId: this.pageId,
        properties: {
          title: this.title,
        },
        sync: true,
      });
    },
    mouseOver() {
      this.hovering = true;
    },
    mouseLeave() {
      this.hovering = false;
    },
    contextMenu(event) {
      this.showingEmbedMoreMenu = true;
      const componentData = {
        outputs: this.outputs,
        timestamps: this.timestamps,
        id: this.pageId,
      };

      const anchor = event.currentTarget.getBoundingClientRect();

      const component = {
        name: 'EmbedContextMenu',
        props: componentData,
      };

      this.showPopup(component, anchor, 220);
    },
    outputHeight() {
      const el = document.getElementById(this.pageId);
      if (el == null) {
        return 0;
      }
      const { height } = el.parentElement.getBoundingClientRect();
      return height;
    },
    onResize() {
      this.$store.dispatch('editor/setOutputHeight',
        {
          id: this.pageId,
          height: this.outputHeight(),
        });
    },
    setupRO() {
      const el = this.$refs.output;
      if (el == null) {
        return;
      }
      this.ro = new ResizeObserver(this.onResize).observe(el);
    },
    componentFor(key) {
      if (this.isActionButton) return ActionButtonEmbed;
      if (this.isRichText) return RichTextEmbed;
      if (this.isInputParameter) return InputParameterEmbed;
      if (this.isTable) return Table;
      return ActionButtonEmbed;
    },
    propsForComponent(key) {
      let propsDict = {
        id: this.pageId,
        pageId: this.pageId,
        isEmbed: true,
        keyOverride: this.keyOverride,
        blockSelected: this.blockSelected,
        blockActive: this.blockActive,
        runId: this.runId,
      };
      propsDict = {
        ...propsDict,
        ...this.outputs,
      };
      return propsDict;
    },
    setTitle({ title, pageId }) {
      if (pageId !== this.pageId) return;
      this.title = title;
    },
    showAndClickEmbedButton(event) {
      this.fleetingButton = event.buttonName;
      this.$nextTick(() => {
        if (this.$refs[event.buttonName] == null) return;
        this.$refs[event.buttonName].$el.click();
      });
    },
    trackMoreMenu() {
      this.showingEmbedMoreMenu = false;
    },
  },
  created() {
    // console.log('created function in Embed.vue');
    this.emitter.on('set-embed-title', this.setTitle);
    this.emitter.on('embed-menu-click', this.showAndClickEmbedButton);
    this.emitter.on('will-close-embed-more-menu', this.trackMoreMenu);
  },
  async mounted() {
    this.setupRO();
  },
  beforeUnmount() {
    delete this.ro;
    this.emitter.off('set-embed-title', this.setTitle);
    this.emitter.off('embed-menu-click', this.showAndClickEmbedButton);
    this.emitter.off('will-close-embed-more-menu', this.trackMoreMenu);
  },
};
</script>
<style scoped>
  [contenteditable]:empty:before {
    color: var(--placeholder-color);
    content: attr(placeholder);
    display: block;
  }

  .fade-enter-active {
    animation: fade .25s;
  }

  .fade-leave-active {
    animation: fade .25s reverse;
  }

  @keyframes fade {
      0% {
          opacity: 0.5;
      }
      100% {
          opacity: 1;
      }
  }

@-moz-keyframes spin { 100% { -moz-transform: rotate(360deg); } }
@-webkit-keyframes spin { 100% { -webkit-transform: rotate(360deg); } }
@keyframes spin { 100% { -webkit-transform: rotate(360deg); transform:rotate(360deg); } }
</style>
