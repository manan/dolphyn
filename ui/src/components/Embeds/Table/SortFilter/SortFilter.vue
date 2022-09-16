<template>
  <div :style="containerStyle">
    <HeadingComponent
      :text="textForMode.headingText"
      :icon="tableIcon"
      :target="viewObjectLocal.name"
      :helpLink="operationName === 'sort' ? docs.table.sort : docs.table.filter"
    />
    <div :style="scrollerStyle">
      <div v-if="operations.length <= 0" :style="sectionStyle">
        <div :style="emptyContainerStyle">
          <div>Use a {{ textForMode.emptyHelpHeadingText }} to:</div>
          {{ textForMode.help1 }}
          <br />
          {{ textForMode.help2 }}
        </div>
      </div>
      <div v-else style="margin-bottom: 2px;">
        <Draggable
          v-model="operationsForDraggable"
          :disabled="!vProps.isSorting"
        >
          <template #items="{ item, index, dragging }">
            <SortFilterRow
              :key="item.key"
              :index="index"
              :isSorting="vProps.isSorting"
              :id="id"
              :fValue="item.filterValue"
              :operation="item"
              :dragging="dragging"
              @did-delete-row="deleteOperationAt"
              @update-values="updateValues($event)"
            />
          </template>
        </Draggable>
      </div>
      <div :style="addContainerStyle">
        <ContextMenuButton
          :title="textForMode.addButtonTitle"
          :isBlue="true"
          @click="addOperation"
        />
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-param-reassign */
/* eslint-disable max-len */

import { mapGetters } from 'vuex';
import { isEqual } from 'lodash';

import * as helpers from '@/helpers/commonFunctions';
import HeadingComponent from '@/components/Common/HeadingComponent.vue';
import ContextMenuButton from '@/components/Common/Button/ContextMenuButton.vue';
import Draggable from '@/components/Common/Draggable.vue';

import tableIcon from '@/assets/icons/icon-table.svg';

import SortFilterRow from './SortFilterRow.vue';
import * as tableActions from '@/logic/tableHelpers/tableActions';

export default {
  name: 'SortFilter',
  components: {
    HeadingComponent,
    ContextMenuButton,
    SortFilterRow,
    Draggable,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      isSorting: true,
      operations: [],
      defaultContainerStyle: {
        display: 'flex',
        flexDirection: 'column',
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
      defaultEmptyContainerStyle: {
        padding: '0 15px 8px',
        fontSize: '0.875rem',
        lineHeight: '1.5',
        whiteSpace: 'nowrap',
      },
      tableIcon,
    };
  },
  computed: {
    ...mapGetters('modernTables', ['headerList', 'headerStatus']),
    ...mapGetters('modernTables', ['dfName', 'viewObject']),
    ...mapGetters('modernTables', ['sortOperations', 'filterOperations']),
    ...mapGetters('codeEnv', ['varDataFrameList']),
    operationsForDraggable: {
      get() {
        return this.operations;
      },
      set(value) {
        if (isEqual(this.operations, value)) return;
        // console.log(this.operations.length, value.length);
        if (this.operations.length !== value.length) return;
        // console.log('setter activated');
        // console.log(JSON.parse(JSON.stringify(this.operations)));
        // console.log(JSON.parse(JSON.stringify(value)));
        // tableActions.setPropertyForTable(this, 'dataPullCompleteForColumnInfo', false);
        tableActions.takeTableAction(this, this.operationName, { oldOps: this.operations, newOps: value, intention: 'reOrder' });
        this.operations = [...value];
      },
    },
    operationName() {
      if (this.vProps.isSorting) return 'sort';
      return 'filter';
    },
    id() {
      return this.vProps.id;
    },
    viewObjectLocal() {
      return this.viewObject(this.id);
    },
    tableTitle() {
      const dfName = this.dfName(this.id);
      return dfName ?? 'df';
    },
    textForMode() {
      if (this.vProps.isSorting) {
        return {
          headingText: 'Sort for',
          addButtonTitle: 'Add a sort',
          emptyHelpHeadingText: 'sort',
          help1: 'Sorts are ordered.',
          help2: 'Add multiple sorts on your dataframe.',
        };
      }

      return {
        headingText: 'Filters for',
        addButtonTitle: 'Add a filter',
        emptyHelpHeadingText: 'filter',
        help1: 'Find rows by index.',
        help2: 'Check for empty values.',
      };
    },
    containerStyle() {
      let minWidth = '400px';
      if (!this.vProps.isSorting) {
        minWidth = '572px';
      }

      return {
        ...this.defaultContainerStyle,
        minWidth,
        background: this.appTheme.popupBackground,
      };
    },
    emptyContainerStyle() {
      return {
        ...this.defaultEmptyContainerStyle,
        color: this.appTheme.subtitleText,
      };
    },
    addContainerStyle() {
      let style = {
        ...this.sectionStyle,
      };

      if (this.operations.length <= 0) {
        style = {
          ...style,
          marginTop: '1px',
          boxShadow: `${this.appTheme.border} 0px -1px 0px`,
        };
      }

      return style;
    },
  },
  watch: {
  },
  methods: {
    addOperation() {
      this.operations.push({
        name: this.operationName,
        key: helpers.guid(),
      });
    },
    deleteOperationAt(key) {
      const idx = this.operations.map((x) => x.key).indexOf(key);
      if (idx === -1) return;
      const [operation] = this.operations.splice(idx, 1);
      this.handleSortOrFilter(operation, 'remove');
    },
    updateValues(value) {
      const idx = this.operations.map((x) => x.key).indexOf(value.key);
      // if index not found - return immediately
      if (idx === -1) return;

      // do not update operations array if value hasn't really changed
      if (isEqual(this.operations[idx], value)) return;

      this.operations[idx] = {
        ...this.operations[idx],
        ...value,
      };

      this.handleSortOrFilter(this.operations[idx], 'addOrChange');
      // console.log(this.vProps.anchor);
    },
    handleSortOrFilter(operation, intention) {
      tableActions.takeTableAction(this, this.operationName, { operation, intention });
    },
    getInitOperations() {
      if (this.vProps.isSorting) return this.sortOperations(this.id);
      return this.filterOperations(this.id);
    },
  },
  created() {
    this.operations = this.getInitOperations();
    this.emitter.emit('block-editor-scroll');
  },
  mounted() {
  },
  beforeUnmount() {
    this.emitter.emit('unblock-editor-scroll');
  },
};
</script>

<style scoped>
</style>
