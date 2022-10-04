<template>
  <div
    :style="containerStyle"
    ref="embed"
  >
    <!-- <div :style="outputParentStyle">
    </div> -->
    <component :is="componentFor(lookupKey)" v-bind="propsForComponent(lookupKey)" />
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable function-paren-newline */

import { mapGetters } from 'vuex';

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
  },
  data() {
    return {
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
      helpIcon,
      moreIcon,
    };
  },
  computed: {
    page() {
      // return this.pageObject(this.pageId);
      return {};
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
      return this.permissions.embeds.edit;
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
    containerStyle() {
      const tempStyle = {
        ...this.containerStyleDefault,
      };
      if (this.isRichText) {
        tempStyle.overflow = 'visible';
      }
      return tempStyle;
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
    ...mapGetters('modernPages', ['pageObject']),
  },
  methods: {
    componentFor(key) {
      // if (this.isActionButton) return ActionButtonEmbed;
      // if (this.isRichText) return RichTextEmbed;
      // if (this.isInputParameter) return InputParameterEmbed;
      // if (this.isTable) return Table;
      return ActionButtonEmbed;
    },
    propsForComponent(key) {
      let propsDict = {
        pageId: this.pageId,
      };
      propsDict = {
        ...propsDict,
        ...this.outputs,
      };
      return propsDict;
    },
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
