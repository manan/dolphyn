<template>
  <div style="padding: 8px 0 0;">
    <div :style="containerStyle">
      <div :style="selectContainerStyle">
        <Select
          :options="columns"
          :defaultOption="columns[0]"
          @selected-option="setSelectedColumn"
        />
        <Select
          :options="tempTransforms"
          :defaultOption="tempTransforms[0]"
          @selected-option="setSelectedTransform"
        />
        <Input
          style="margin-right: 8px;"
          v-if="transformRequiresInput"
          placeholder="Value"
          v-model="transformInputValue"
          :spellcheck="false"
        />
        <Select
          v-else-if="transformRequiresSelect"
          :options="columnTypes"
          :defaultOption="columnTypes[0]"
          @selected-option="setSelectedNewColumnType"
        />
      </div>
      <div :style="rowMenuContainerStyle">
        <Button
          :leftIcon="{
            icon: closeIcon
          }"
          :tooltip="tooltipFor('edit')"
          @click="advancedTransform"
        />
        <Button
          :leftIcon="{
            icon: closeIcon,
            isSecondary: true,
          }"
          :isSubtitle="true"
          :tooltip="tooltipFor('delete')"
          @click="deleteRow"
        />
      </div>
    </div>
  </div>
</template>
<script>
/* eslint-disable no-param-reassign */
import { mapGetters } from 'vuex';
// import * as logger from '@/utilities/logger';
// import * as tableFunctions from '@/helpers/tableFunctions';
import Select from '@/components/Common/Select/Select.vue';
import Input from '@/components/Common/Input.vue';
import Button from '@/components/Common/Button/Button.vue';
import { isObjectNullOrEmpty } from '@/helpers/commonFunctions';

import closeIcon from '@/assets/icons/icon-close.svg';

export default {
  name: 'TransformTableRow',
  emits: ['did-delete-row', 'update-values'],
  components: {
    Select,
    Input,
    Button,
  },
  props: {
    index: Number,
    id: String,
    indexKey: String,
  },
  computed: {
    ...mapGetters('modernTables', ['headerList', 'headerType', 'headerStatus', 'columnsForView']),
    headerTypeList() {
      return this.headerType(this.id);
    },
    columns() {
      return this.columnsForView(this.id);
    },
    transformRequiresInput() {
      if (this.selectedTransform.text === 'Replace NaN with') {
        return true;
      }
      return false;
    },
    transformRequiresSelect() {
      if (this.selectedTransform.text === 'Change Type') {
        return true;
      }
      return false;
    },
  },
  data() {
    return {
      transformInputValue: '',
      tempTransforms: [
        { text: 'Drop rows with NaN', id: 'dropRowsWithNaN' },
        { text: 'Replace NaN with', id: 'replaceNaNWith' },
        { text: 'Remove duplicate rows', id: 'removeDuplicateRows' },
        { text: 'Square', id: 'square' },
        { text: 'Split', id: 'split' },
        { text: 'Absolute Value', id: 'absoluteValue' },
        { text: 'Change Type', id: 'changeType' },
      ],
      columnTypes: [ // TODO: MAKE MORE ROBUST AND PASS TO SELECT ACCORDINGLY
        { text: 'String', id: 'string' },
        { text: 'Number', id: 'number' },
        { text: 'Boolean', id: 'boolean' },
      ],
      selectedColumn: {},
      selectedTransform: {},
      selectedNewColumnType: {},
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
      rowMenuContainerStyle: {
        marginLeft: 'auto',
        marginRight: '14px',
        flexShrink: '0',
      },
      closeIcon,
    };
  },
  watch: {
    selectedColumn(newVal, oldVal) {
      if (isObjectNullOrEmpty(oldVal)) {
        return;
      }
      this.updateValues();
    },
    selectedTransform(newVal, oldVal) {
      if (isObjectNullOrEmpty(oldVal)) {
        return;
      }
      this.updateValues();
    },
    selectedNewColumnType(newVal, oldVal) {
      if (isObjectNullOrEmpty(oldVal)) {
        return;
      }
      this.updateValues();
    },
  },
  methods: {
    tooltipFor(key) {
      const tooltips = {
        delete: {
          title: 'Remove transform',
          from: 'bottom',
        },
        edit: {
          title: 'Advanced',
          from: 'bottom',
        },
      };

      return tooltips[key];
    },
    selectIdFor(type) {
      return `${this.id}_${this.indexKey}_${type}`;
    },
    setSelectedColumn(selectedItem) {
      this.selectedColumn = selectedItem;
    },
    setSelectedTransform(selectedItem) {
      this.selectedTransform = selectedItem;
    },
    setSelectedNewColumnType(selectedItem) {
      this.selectedNewColumnType = selectedItem;
    },
    deleteRow() {
      this.$emit('did-delete-row', this.index);
    },
    advancedTransform() {
      this.showModal2('AdvancedTransform', {});
    },
    updateValues() {
      if (isObjectNullOrEmpty(this.selectedColumn)) {
        return;
      }
      if (isObjectNullOrEmpty(this.selectedTransform)) {
        return;
      }
      if (isObjectNullOrEmpty(this.selectedNewColumnType)) {
        return;
      }
      const value = {
        selectedColumn: this.selectedColumn,
        selectedTransform: this.selectedTransform,
        selectedNewColumnType: this.selectedNewColumnType,
        index: this.index,
      };

      this.$emit('update-values', value);
    },
    getInitTransforms() {
    },
  },
  created() {
    this.transformInputValue = this.getInitTransforms();
  },
};
</script>>
