<template>
  <div :style="containerStyle">
    <div :style="scrollerStyle" ref="scroller">
      <div :style="sectionOneStyle" v-if="vProps.items.length > 0">
        <div :style="sectionTitleStyle">Map to</div>
        <ContextListButton
          v-for="item in vProps.items"
          :key="item"
          :item="item"
          @click.stop="handleClickOnItem(item)"
        />
      </div>
      <div :style="sectionNStyle" v-if="vProps.addSiblings.length > 0">
        <div :style="sectionTitleStyle">Map as an array to</div>
        <ContextListButton
          v-for="item in vProps.addSiblings"
          :key="item"
          :item="item"
          @click.stop="handleClickOnItem({ ...item, id: 'asArray' })"
        />
      </div>
      <div :style="sectionNStyle" v-if="vProps.addNew">
        <ContextListButton
          :item="addNewItem"
          @click.stop="handleClickOnItem({ id: 'new' })"
        />
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-param-reassign */
/* eslint-disable prefer-destructuring */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */

// import * as logger from '@/utilities/logger';
import ContextListButton from '@/components/Common/Button/ContextListButton.vue';

import plusIcon from '@/assets/icons/icon-plus.svg';

export default {
  name: 'InsertMapMenu',
  inject: ['global'],
  components: {
    ContextListButton,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      addNewItem: {
        name: 'Add as new table',
        iconPath: plusIcon,
      },
      containerStyle: {
        display: 'flex',
        flexDirection: 'column',
        minWidth: '180px',
        width: '250px',
        height: '100%',
        maxHeight: '40vh',
      },
      scrollerStyle: {
        flexGrow: '1',
        minHeight: '0',
        scrollPaddingBottom: '6px',
        scrollPaddingTop: '6px',
        overflow: 'hidden auto',
      },
      sectionOneStyle: {
        padding: '6px 0',
      },
      defaultSectionTitleStyle: {
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        padding: '0 14px',
        margin: '8px 0',
        fontSize: '0.75rem',
        lineHeight: '1.2',
        userSelect: 'none',
        textTransform: 'uppercase',
        fontWeight: '500',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      sectionZeroStyle: {
        padding: '4px 0 4px',
      },
      plusIcon,
    };
  },
  computed: {
    title() {
      if (this.vProps.sectionList == null || this.vProps.sectionList.length === 0) return '';
      return this.vProps.sectionList[0]?.title;
    },
    sectionNStyle() {
      if (this.vProps.items.length === 0) return this.sectionZeroStyle;
      return {
        ...this.sectionOneStyle,
        marginTop: '6px',
        boxShadow: `${this.appTheme.palette.neutral[100]} 0px -1px 0px`,
      };
    },
    sectionTitleStyle() {
      return {
        ...this.defaultSectionTitleStyle,
        color: this.appTheme.subtitleText,
      };
    },
  },
  methods: {
    handleClickOnItem(item) {
      if (item.id === 'new') {
        this.emitter.emit('clicked-on-insert-map-menu', { variable: this.vProps.variable, action: 'addNewTable' });
        return;
      }
      if (item.id === 'asArray') {
        this.emitter.emit('clicked-on-insert-map-menu', { variable: this.vProps.variable, action: 'addToExistingAsArray', item });
        return;
      }
      this.emitter.emit('clicked-on-insert-map-menu', { variable: this.vProps.variable, action: 'addToExisting', item });
    },
  },
};
</script>

<style scoped>
</style>
