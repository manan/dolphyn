<template>
  <div style="padding: 8px 0 0;">
    <div :style="containerStyle">
      <Grab v-if="isSorting" :style="grabStyle" :dragging="dragging" />
      <div :style="selectContainerStyle">
        <div v-if="!isSorting" :style="filterJoinConditionContainerStyle">
          <div v-if="index === 0" :style="filter0PreStyle">Where</div>
          <Select
            v-else
            :selectedOption="operation.selectedJoinCondition"
            :options="joinConditions"
            :defaultOption="joinConditions[0]"
            :dragging="dragging"
            @selected-option="setSelectedJoinCondition($event)"
            :style="selectStyle"
          />
        </div>
        <Select
          :selectedOption="operation.selectedColumn"
          :options="columns"
          :defaultOption="columns[0]"
          :dragging="dragging"
          @selected-option="setSelectedColumn($event)"
          :style="selectStyle"
        />
        <Select
          :selectedOption="operation.selectedOperation"
          :options="operationsForSelectedColumn"
          :defaultOption="operationsForSelectedColumn[0]"
          :dragging="dragging"
          @selected-option="setSelectedOperation($event)"
          :style="selectStyle"
        />
        <Input
          :style="inputStyle"
          v-if="!isSorting && showFilterValue"
          placeholder="Value"
          v-model="filterValue"
          :spellcheck="false"
        />
      </div>
      <div :style="deleteContainerStyle">
        <Button
          :leftIcon="{
            icon: closeIcon,
            isSecondary: true,
          }"
          :tooltip="tooltipForDelete"
          :dragging="dragging"
          @mouseup="deleteRow"
        />
      </div>
    </div>
  </div>
</template>
<script>
/* eslint-disable no-param-reassign */
/* eslint-disable max-len */

import { mapGetters } from 'vuex';
// import * as tableFunctions from '@/helpers/tableFunctions';
import Select from '@/components/Common/Select/Select.vue';
import Input from '@/components/Common/Input.vue';
import Grab from '@/components/Common/Grab.vue';
import Button from '@/components/Common/Button/Button.vue';
import { isObjectNullOrEmpty } from '@/helpers/commonFunctions';

import closeIcon from '@/assets/icons/icon-close.svg';

import * as tableConfig from '@/logic/tableHelpers/tableConfig';

export default {
  name: 'SortFilterRow',
  emits: ['did-delete-row', 'update-values'],
  components: {
    Select,
    Input,
    Button,
    Grab,
  },
  props: {
    index: Number,
    id: String,
    isSorting: {
      type: Boolean,
      default: true,
    },
    fValue: String,
    operation: Object,
    dragging: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      queryTimeout: null,
      filterValue: '',
      sortDirOptions: tableConfig.sortDirOptions,
      joinConditions: tableConfig.joinConditions,
      filterStringOptions: tableConfig.filterStringOptions,
      filterIntOptions: tableConfig.filterIntOptions,
      filterBooleanOptions: tableConfig.filterBooleanOptions,
      filterDateOptions: tableConfig.filterDateOptions,
      filterTimeDeltaOptions: tableConfig.filterTimeDeltaOptions,
      selectedColumn: {},
      selectedOperation: {},
      selectedJoinCondition: {},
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
      },
      filterJoinConditionContainerStyle: {
        minWidth: '80px',
        display: 'flex',
        justifyContent: 'flex-end',
      },
      defaultFilter0PreStyle: {
        fontSize: '0.875rem',
        lineHeight: '30px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        marginRight: '8px',
      },
      grabStyle: {
        marginLeft: '10px',
        marginRight: '-8px',
      },
      inputStyle: {
        marginRight: '2px', // For the input highlight bug
        minWidth: '120px',
      },
      closeIcon,
    };
  },
  computed: {
    ...mapGetters('modernTables', ['headerList', 'headerType', 'headerStatus', 'filterOperations']),
    ...mapGetters('modernTables', ['headerListFromTableDock', 'headerTypeFromTableDock']),
    ...mapGetters('modernTables', ['columnsForView']),
    tooltipForDelete() {
      if (this.isSorting) {
        return {
          title: 'Remove sort rule',
          from: 'bottom',
        };
      }

      return {
        title: 'Remove filter rule',
        from: 'bottom',
      };
    },
    headerTypeList() {
      return this.headerType(this.id);
    },
    columns() {
      return this.columnsForView(this.id);
    },
    operationsForSelectedColumn() {
      if (this.isSorting) {
        return this.sortDirOptions;
      }

      let filterColumnType = 'String';
      if (isObjectNullOrEmpty(this.selectedColumn)) {
        if (this.columns.length > 0) {
          filterColumnType = this.columns[0].type;
        }
      } else {
        filterColumnType = this.selectedColumn.type;
      }
      if (filterColumnType === 'String') {
        return this.filterStringOptions;
      }
      if (filterColumnType === 'Number') {
        return this.filterIntOptions;
      }
      if (filterColumnType === 'Boolean') {
        return this.filterBooleanOptions;
      }
      if (filterColumnType === 'Date') {
        return this.filterDateOptions;
      }
      if (filterColumnType === 'TimeDelta') {
        return this.filterTimeDeltaOptions;
      }
      return this.filterStringOptions;
    },
    filter0PreStyle() {
      return {
        ...this.defaultFilter0PreStyle,
        color: this.appTheme.headingText,
      };
    },
    selectStyle() {
      if (this.isSorting) return {};
      return {
        width: '120px',
      };
    },
    showFilterValue() {
      return !tableConfig.filterOperationsWithNoFilterValue.includes(this.operation.selectedOperation?.text);
    },
  },
  watch: {
    filterValue() {
      clearTimeout(this.queryTimeout);
      this.queryTimeout = setTimeout(() => {
        this.updateValues();
      }, 500);
    },
    selectedColumn() {
      this.updateValues();
    },
    selectedOperation() {
      this.updateValues();
    },
    selectedJoinCondition() {
      this.updateValues();
    },
  },
  methods: {
    setSelectedColumn(selectedItem) {
      this.selectedColumn = selectedItem;
    },
    setSelectedOperation(selectedItem) {
      this.selectedOperation = selectedItem;
    },
    setSelectedJoinCondition(selectedItem) {
      this.selectedJoinCondition = selectedItem;
    },
    deleteRow() {
      if (this.dragging) return;
      this.$emit('did-delete-row', this.operation.key);
    },
    updateValues() {
      if (isObjectNullOrEmpty(this.selectedColumn)) return;

      if (isObjectNullOrEmpty(this.selectedOperation)) return;

      if (!this.isSorting && this.index > 0 && isObjectNullOrEmpty(this.selectedJoinCondition)) return;

      const value = {
        selectedColumn: this.selectedColumn,
        selectedOperation: this.selectedOperation,
        key: this.operation.key,
        name: this.operation.name,
      };
      if (!this.isSorting) {
        value.selectedJoinCondition = this.selectedJoinCondition;
        value.filterValue = this.filterValue;
      }
      this.$emit('update-values', value);
    },
    getInitFilterValue() {
      if (this.fValue == null) {
        return '';
      }
      return this.fValue;
    },
  },
  created() {
    this.filterValue = this.getInitFilterValue();
    this.selectedColumn = this.operation.selectedColumn;
    this.selectedJoinCondition = this.operation.selectedJoinCondition;
    this.selectedOperation = this.operation.selectedOperation;
  },
};
</script>>
