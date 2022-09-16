<template>
  <div style="padding: 8px 0 0;">
    <div :style="containerStyle">
      <Grab :style="grabStyle" :dragging="dragging" />
      <div :style="selectContainerStyle">
        <Select
          :style="aggSelectStyle"
          :selectedOption="miniOperation.selectedAggregation"
          :options="aggregationOptions"
          :defaultOption="aggregationOptions[0]"
          :dragging="dragging"
          @selected-option="setSelectedAggregation($event)"
        />
        <Select
          :style="selectStyle"
          :selectedOption="miniOperation.selectedColumn"
          :options="columns"
          :defaultOption="columns[0]"
          :dragging="dragging"
          @selected-option="setSelectedColumn($event)"
        />
      </div>
      <div :style="deleteContainerStyle">
        <Button
          :leftIcon="{
            icon: closeIcon,
            isSecondary: true,
          }"
          :isSubtitle="true"
          :tooltip="tooltips.delete"
          :dragging="dragging"
          @mouseup="deleteRow"
        />
      </div>
    </div>
  </div>
</template>
<script>
/* eslint-disable no-param-reassign */

import { mapGetters } from 'vuex';
import * as helpers from '@/helpers/commonFunctions';
// import * as tableFunctions from '@/helpers/tableFunctions';
import Select from '@/components/Common/Select/Select.vue';
import Grab from '@/components/Common/Grab.vue';

import Button from '@/components/Common/Button/Button.vue';

import closeIcon from '@/assets/icons/icon-close.svg';

export default {
  name: 'GroupAggregationRow',
  emits: ['did-delete-row', 'update-values'],
  components: {
    Select,
    Button,
    Grab,
  },
  props: {
    tableId: String,
    index: Number,
    miniOperation: Object,
    context: String,
    dragging: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      selectedColumn: {},
      selectedAggregation: {},
      tooltips: {
        delete: {
          title: 'Remove aggregation',
          from: 'bottom',
        },
      },
      aggregationOptions: [
        { text: 'Count', id: 'count' },
        { text: 'Count distinct', id: 'countDistinct' },
        { text: 'Min', id: 'min' },
        { text: 'Max', id: 'max' },
        { text: 'Sum', id: 'sum' },
        { text: 'Average', id: 'average' },
      ],
      containerStyle: {
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.2',
        width: '100%',
        userSelect: 'none',
        fontSize: '0.875rem',
      },
      selectContainerStyle: {
        margin: '0 14px',
        flex: '1 1 auto',
        minHeight: '36px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: 'flex',
        alignItems: 'center',
        flexGrow: '1',
      },
      deleteContainerStyle: {
        marginLeft: 'auto',
        marginRight: '14px',
        flexShrink: '0',
        visibility: this.index > 0 ? 'visible' : 'hidden',
      },
      selectStyle: {
        marginRight: '0',
        justifyContent: 'space-between',
        width: '100%',
      },
      grabStyle: {
        marginLeft: '10px',
        marginRight: '-8px',
      },
      closeIcon,
    };
  },
  computed: {
    ...mapGetters('modernTables', ['headerList', 'headerType']),
    ...mapGetters('modernTables', ['headerListFromTableDock', 'headerTypeFromTableDock']),
    ...mapGetters('modernTables', ['columnsFromTableDock']),
    showDelete() {
      return this.index > 0;
    },
    headerTypeList() {
      return this.headerTypeFromTableDock(this.tableId);
    },
    columns() {
      return this.columnsFromTableDock(this.tableId);
    },
    aggSelectStyle() {
      return {
        ...this.selectStyle,
        marginRight: '8px',
      };
    },
  },
  watch: {
    selectedColumn() {
      this.updateValues();
    },
    selectedAggregation() {
      this.updateValues();
    },
  },
  methods: {
    deleteRow() {
      if (this.dragging) return;
      this.$emit('did-delete-row', { id: this.miniOperation.id, context: this.context });
    },
    setSelectedColumn(selectedItem) {
      this.selectedColumn = selectedItem;
    },
    setSelectedAggregation(selectedItem) {
      this.selectedAggregation = selectedItem;
    },
    updateValues() {
      if (helpers.isObjectNullOrEmpty(this.selectedColumn)) return;
      if (helpers.isObjectNullOrEmpty(this.selectedAggregation)) return;
      const value = {
        ...this.miniOperation,
        selectedColumn: this.selectedColumn,
        selectedAggregation: this.selectedAggregation,
      };
      this.$emit('update-values', { miniOperation: value, context: this.context });
    },
  },
  created() {
    this.selectedColumn = this.miniOperation.selectedColumn;
    this.selectedAggregation = this.miniOperation.selectedAggregation;
  },
};
</script>
