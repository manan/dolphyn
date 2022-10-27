<template>
  <div :style="wrapperStyle">
    <div
      :style="containerStyle"
      ref="embed"
    >
      <component :is="componentFor(lookupKey)" v-bind="propsForComponent(lookupKey)" />
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable function-paren-newline */

import { mapGetters } from 'vuex';
import { inject } from 'vue';

import Button from '@/components/Common/Button/Button.vue';

import helpIcon from '@/assets/icons/icon-help.svg';
import moreIcon from '@/assets/icons/icon-more.svg';

import * as definitions from '@/logic/definitions/components';
import { useBlockStore } from '@/store/blockStore';
import { useTableStore } from '@/store/tableStore';

import RichTextEmbed from './RichTextEmbed.vue';
import InputParameterEmbed from './InputParameterEmbed.vue';
import ActionButtonEmbed from './ActionButtonEmbed.vue';
import ListEmbed from './ListEmbed.vue';
import CardEmbed from './CardEmbed.vue';
import TileEmbed from './TileEmbed.vue';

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
  inject: ['blockConfig'],
  setup(props) {
    const blockStore = useBlockStore();
    const tableStore = useTableStore();
    const selectedBlockId = inject('selectedBlockId');
    return { blockStore, tableStore, selectedBlockId };
  },
  data() {
    return {
      containerStyleDefault: {
        display: 'flex',
        flexDirection: 'column',
        flexGrow: '1',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      },
      helpIcon,
      moreIcon,
    };
  },
  computed: {
    lookupKey() {
      return this.pageType;
    },
    page() {
      return this.blockStore.page(this.pageId) ?? {};
    },
    pageType() {
      return this.blockStore.pageType(this.pageId);
    },
    config() {
      return this.blockStore.config(this.pageId);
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
    isListEmbed() {
      return definitions.isListEmbed(this.page);
    },
    isCheckboxListEmbed() {
      return definitions.isCheckboxListEmbed(this.page);
    },
    isCardEmbed() {
      return definitions.isCardEmbed(this.page);
    },
    isTileEmbed() {
      return definitions.isTileEmbed(this.page);
    },
    isTableView() {
      return definitions.isTableView(this.page);
    },
    containerStyle() {
      const tempStyle = {
        ...this.containerStyleDefault,
      };
      return tempStyle;
    },
    wrapperStyle() {
      const result = {
        color: this.appTheme.palette.neutral[900],
        fontSize: '1rem',
        width: '100%',
        height: '100%',
        padding: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      };
      if (this.isTableView) {
        const scrollId = this.config?.scroll?.selectedId;
        if (scrollId === 'container') {
          result.alignItems = 'flex-start';
          result.overflow = 'auto';
        } else {
          result.alignItems = 'flex-start';
          result.overflow = 'hidden';
        }

        const paddingId = this.config?.padding?.selectedId;
        if (paddingId === 'none') {
          result.paddingRight = '0px';
          result.paddingLeft = '0px';
        } else if (paddingId === 'standard') {
          result.paddingRight = '8px';
          result.paddingLeft = '8px';
        } else if (paddingId === 'loose') {
          result.paddingRight = '16px';
          result.paddingLeft = '16px';
        }
        return result;
      }
      return result;
    },
  },
  methods: {
    componentFor(key) {
      if (this.isActionButton) return ActionButtonEmbed;
      if (this.isListEmbed || this.isCheckboxListEmbed) return ListEmbed;
      if (this.isCardEmbed) return CardEmbed;
      if (this.isTileEmbed) return TileEmbed;
      return ActionButtonEmbed;
    },
    transformConfig(config) {
      const result = {};
      if ('background' in config) {
        if (config.background.selectedId != null) {
          result.colorDict = {
            type: config.background.selectedId.split(' ')[0],
            level: parseInt(config.background.selectedId.split(' ')[1], 10),
          };
        }
      }
      if ('content' in config) {
        result.title = config.content.value;
      }

      // listEmbed
      if ('contentTitle' in config && 'contentDetails' in config && 'contentCaption' in config && 'contentImage' in config) {
        const items = [];
        const data = this.tableStore.tableData('users'); // TODO - need to use the dataId - but havent decided where to access dataId from for a given embed - for example, can an embed have references to multiple data ids? or only one?
        const columnNames = Object.keys(data); // TODO - add column length check codnition
        const numRows = data[columnNames[0]].length;
        const itemObject = {};
        if (config.contentTitle.selectedId) {
          itemObject.title = data[config.contentTitle.selectedId];
        }
        if (config.contentDetails.selectedId) {
          itemObject.subtitle = data[config.contentDetails.selectedId];
        }
        if (config.contentCaption.selectedId) {
          itemObject.caption = data[config.contentDetails.selectedId];
        }
        if (config.contentImage.selectedId) {
          itemObject.iconObject = data[config.contentImage.selectedId].map((media) => ({ avatar: media }));
        }

        for (let i = 0; i < numRows; i += 1) {
          const tempObject = {};
          tempObject.title = (itemObject.title ?? [])[i];
          tempObject.subtitle = (itemObject.subtitle ?? [])[i];
          tempObject.caption = (itemObject.caption ?? [])[i];
          tempObject.iconObject = (itemObject.iconObject ?? [])[i];
          items.push(tempObject);
        }
        result.items = items;
      }

      // checkboxListEmbed
      if ('contentTitle' in config && 'contentDetails' in config && 'contentCaption' in config && 'contentImage' in config && 'contentCheckbox' in config) {
        const items = [];
        const data = this.tableStore.tableData('users'); // TODO - need to use the dataId - but havent decided where to access dataId from for a given embed - for example, can an embed have references to multiple data ids? or only one?
        const columnNames = Object.keys(data); // TODO - add column length check codnition
        const numRows = data[columnNames[0]].length;
        const itemObject = {};
        if (config.contentTitle.selectedId) {
          itemObject.title = data[config.contentTitle.selectedId];
        }
        if (config.contentDetails.selectedId) {
          itemObject.subtitle = data[config.contentDetails.selectedId];
        }
        if (config.contentCaption.selectedId) {
          itemObject.caption = data[config.contentDetails.selectedId];
        }
        if (config.contentImage.selectedId) {
          itemObject.iconObject = data[config.contentImage.selectedId].map((media) => ({ avatar: media }));
        }
        if (config.contentCheckbox.selectedId) {
          itemObject.checkbox = data[config.contentCheckbox.selectedId];
        }

        for (let i = 0; i < numRows; i += 1) {
          const tempObject = {};
          tempObject.title = (itemObject.title ?? [])[i];
          tempObject.subtitle = (itemObject.subtitle ?? [])[i];
          tempObject.caption = (itemObject.caption ?? [])[i];
          tempObject.iconObject = (itemObject.iconObject ?? [])[i];
          tempObject.checkbox = (itemObject.checkbox ?? [])[i];
          items.push(tempObject);
        }
        result.items = items;
      }

      // cardEmbed
      if ('contentTitle' in config && 'contentDetails' in config && 'contentHeader' in config && 'contentImage' in config) {
        const items = [];
        const data = this.tableStore.tableData('users'); // TODO - need to use the dataId - but havent decided where to access dataId from for a given embed - for example, can an embed have references to multiple data ids? or only one?
        const columnNames = Object.keys(data); // TODO - add column length check codnition
        const numRows = data[columnNames[0]].length;
        const itemObject = {};
        if (config.contentHeader.selectedId) {
          itemObject.header = data[config.contentHeader.selectedId];
        }
        if (config.contentTitle.selectedId) {
          itemObject.title = data[config.contentTitle.selectedId];
        }
        if (config.contentDetails.selectedId) {
          itemObject.details = data[config.contentDetails.selectedId];
        }
        if (config.contentImage.selectedId) {
          itemObject.iconObject = data[config.contentImage.selectedId].map((media) => ({ avatar: media }));
        }

        for (let i = 0; i < numRows; i += 1) {
          const tempObject = {};
          tempObject.header = (itemObject.header ?? [])[i];
          tempObject.title = (itemObject.title ?? [])[i];
          tempObject.details = (itemObject.details ?? [])[i];
          tempObject.iconObject = (itemObject.iconObject ?? [])[i];
          tempObject.isFavourite = false;
          items.push(tempObject);
        }
        result.items = items;
      }

      // tileEmbed
      if ('contentTitle' in config && 'contentDetails' in config && 'contentImage' in config) {
        const items = [];
        const data = this.tableStore.tableData('users'); // TODO - need to use the dataId - but havent decided where to access dataId from for a given embed - for example, can an embed have references to multiple data ids? or only one?
        const columnNames = Object.keys(data); // TODO - add column length check codnition
        const numRows = data[columnNames[0]].length;
        const itemObject = {};
        if (config.contentTitle.selectedId) {
          itemObject.title = data[config.contentTitle.selectedId];
        }
        if (config.contentDetails.selectedId) {
          itemObject.details = data[config.contentDetails.selectedId];
        }
        if (config.contentImage.selectedId) {
          itemObject.iconObject = data[config.contentImage.selectedId].map((media) => ({ avatar: media }));
        }

        for (let i = 0; i < numRows; i += 1) {
          const tempObject = {};
          tempObject.title = (itemObject.title ?? [])[i];
          tempObject.details = (itemObject.details ?? [])[i];
          tempObject.iconObject = (itemObject.iconObject ?? [])[i];
          tempObject.isFavourite = false;
          items.push(tempObject);
        }
        result.items = items;
      }

      if ('icons' in config) {
        const iconIndex = this.blockConfig.state.options.icons.map((option) => option.id).indexOf(config.icons.selectedId);
        if (iconIndex >= 0) {
          result.iconObject = {
            icon: this.blockConfig.state.options.icons[iconIndex].value,
            slot: (result.title ?? '').length > 0 ? 'start' : 'icon-only',
            isFromLibrary: true,
          };
        } else {
          const emojiIndex = this.blockConfig.state.options.emojis.map((option) => option.id).indexOf(config.icons.selectedId);
          if (emojiIndex >= 0) {
            result.iconObject = {
              icon: this.blockConfig.state.options.emojis[emojiIndex].value,
              slot: (result.title ?? '').length > 0 ? 'start' : 'icon-only',
              isEmoji: true,
            };
          }
        }
      }
      if ('borderRadius' in config) {
        const index = this.blockConfig.state.options.borderRadius.map((option) => option.id).indexOf(config.borderRadius.selectedId);
        if (index >= 0) {
          result.borderRadius = this.blockConfig.state.options.borderRadius[index].value;
        }
      }
      if ('padding' in config && (this.isListEmbed || this.isCheckboxListEmbed)) {
        const paddingId = this.config?.padding?.selectedId;
        if (paddingId === 'none') {
          result.borderRadius = '0px';
        }
      }
      if ('buttonStates' in config) {
        const index = this.blockConfig.state.options.buttonStates.map((option) => option.id).indexOf(config.buttonStates.selectedId);
        if (index >= 0) {
          result.fill = this.blockConfig.state.options.buttonStates[index].value;
        }
      }
      if ('aspectRatio' in config) {
        const index = this.blockConfig.state.options.aspectRatio.map((option) => option.id).indexOf(config.aspectRatio.selectedId);
        if (index >= 0) {
          result.aspectRatio = this.blockConfig.state.options.aspectRatio[index].value;
        }
      }
      if ('cardSize' in config) {
        const index = this.blockConfig.state.options.cardSize.map((option) => option.id).indexOf(config.cardSize.selectedId);
        if (index >= 0) {
          result.cardSize = this.blockConfig.state.options.cardSize[index].value;
        }
      }
      if ('textPosition' in config) {
        const index = this.blockConfig.state.options.textPosition.map((option) => option.id).indexOf(config.textPosition.selectedId);
        if (index >= 0) {
          result.textPosition = this.blockConfig.state.options.textPosition[index].value;
        }
      }
      if ('orientation' in config) {
        const index = this.blockConfig.state.options.orientation.map((option) => option.id).indexOf(config.orientation.selectedId);
        if (index >= 0) {
          result.orientation = this.blockConfig.state.options.orientation[index].value;
        }
      }
      if ('overlayButton' in config) {
        const index = this.blockConfig.state.options.overlayButton.map((option) => option.id).indexOf(config.overlayButton.selectedId);
        if (index >= 0) {
          result.overlayButton = this.blockConfig.state.options.overlayButton[index].value;
        }
      }
      if ('overlayTag' in config) {
        result.overlayTag = config.overlayTag.value;
      }
      if ('overlayAvatarText' in config) {
        result.overlayAvatarText = config.overlayAvatarText.value;
      }
      if ('overlayCaption' in config) {
        result.overlayCaption = config.overlayCaption.value;
      }
      if ('tilesPerRow' in config) {
        result.tilesPerRow = parseInt(config.tilesPerRow.value ?? 1, 10);
      }
      return result;
    },
    propsForComponent(key) {
      let propsDict = {
        pageId: this.pageId,
        hasCheckbox: this.isCheckboxListEmbed,
      };
      propsDict = {
        ...propsDict,
        ...this.transformConfig(this.config),
      };
      return propsDict;
    },
    handleDelete() {
      this.selectedBlockId = null;
      this.blockStore.deletePage(this.pageId);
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
