<template>
  <div :style="containerStyle">
    <HeadingComponent
      text="Columns for"
      :icon="tableIcon"
      :target='viewObjectLocal.name'
      :helpLink="docs.table.columns"
    />
    <div :style="scrollerStyle">
      <div :style="sectionStyle">
        <ContextMenuToggleButton
          :title="indexColumn.title"
          :isOn="indexColumn.showing"
          :canMove="permissions.outputs.edit"
          @mouseup="toggleColumn(0)"
        />
        <Draggable v-model="columnsForDraggable" :disabled="isGroupView">
          <template #items="{ item, index, dragging }">
            <ContextMenuToggleButton
              :title="item.title"
              :isOn="item.showing"
              :canMove="permissions.outputs.edit"
              :dragging="dragging"
              @mouseup="toggleColumn(index + 1, dragging)"
            />
          </template>
        </Draggable>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */

import { mapGetters } from 'vuex';
import { isEqual } from 'lodash';

import * as helpers from '@/helpers/commonFunctions';
// import * as tableFunctions from '@/helpers/tableFunctions';
// import * as tableCodeFunctions from '@/helpers/tableCodeFunctions';

import ContextMenuToggleButton from '@/components/Common/Button/ContextMenuToggleButton.vue';
import HeadingComponent from '@/components/Common/HeadingComponent.vue';
import Draggable from '@/components/Common/Draggable.vue';

import tableIcon from '@/assets/icons/icon-table.svg';

import * as tableActions from '@/logic/tableHelpers/tableActions';

export default {
  name: 'ColumnToggle',
  components: {
    ContextMenuToggleButton,
    HeadingComponent,
    Draggable,
  },
  props: {
    vProps: Object,
  },
  computed: {
    ...mapGetters('modernTables', ['headerList', 'headerStatus', 'headerIDs']),
    ...mapGetters('modernTables', ['dfName', 'viewType', 'viewObject']),
    ...mapGetters('codeEnv', ['varDataFrameList']),
    ...mapGetters('modernPages', ['currPage']),
    isGroupView() {
      return this.viewType(this.id) === 'group';
    },
    headerIDsList() {
      return this.headerIDs(this.id);
    },
    id() {
      return this.vProps.id;
    },
    indexColumn() {
      return this.columns[0];
    },
    columnsForDraggable: {
      get() {
        return this.columns.slice(1);
      },
      set(value) {
        // console.log(value);
        if (isEqual(this.columns.slice(1), value)) return;
        value = [this.indexColumn, ...value];
        // console.log(value);
        this.reorderColumns(value);
      },
    },
    columns() {
      const result = [];
      this.headerList(this.id).forEach((title, ind) => {
        if (ind === 0) {
          title = 'Index';
        }
        const tempDict = {
          title,
          showing: this.headerStatus(this.id)[ind],
          id: this.headerIDsList[ind],
          key: helpers.guid(),
        };
        result.push(tempDict);
      });
      return result;
    },
    viewObjectLocal() {
      return this.viewObject(this.id);
    },
    tableTitle() {
      const dfName = this.dfName(this.id);
      return dfName ?? 'df';
    },
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.popupBackground,
      };
    },
  },
  data() {
    return {
      defaultContainerStyle: {
        display: 'flex',
        flexDirection: 'column',
        minWidth: '320px',
        maxWidth: 'calc(100vw - 24px)',
        height: '100%',
        maxHeight: '40vh',
      },
      scrollerStyle: {
        flexGrow: '1',
        overflow: 'hidden auto',
        minHeight: '0',
      },
      sectionStyle: {
        padding: '6px 0',
      },
      tableIcon,
    };
  },
  mounted() {
  },
  methods: {
    toggleColumn(idx, dragging = false) {
      if (dragging) return;
      tableActions.takeTableAction(this, 'toggleColumn', { realIndex: idx });
    },
    reorderColumns(value) {
      // tableActions.setPropertyForTable(this, 'dataPullCompleteForColumnInfo', false);
      tableActions.takeTableAction(this, 'reorderColumns', { newColumns: value, oldColumns: this.columns });
    },
  },
};
</script>

<style scoped>
</style>
