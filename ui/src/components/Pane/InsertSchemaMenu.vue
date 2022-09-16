<template>
  <div :style="containerStyle">
    <div :style="sectionZeroStyle">
      <div :style="inputContainerstyle">
        <Input
          :focused="vProps.focused ?? true"
          :placeholder="vProps.placeholder ?? 'Search items'"
          v-model="variableName"
          :hasCloseButton="true"
          ref="varInput"
          :clearInputOnEscape="true"
          @keydown.esc.stop="escapePressed"
        />
        <Button
          :leftIcon="{
            icon: tableIcon,
          }"
          :purpose="'primary'"
          :title="'New table'"
          @mouseup.stop="addNewTable({ title: vProps.title ?? 'result' })"
          :style="{ marginLeft: '0px', width: '100px' }"
          v-if="showAddNewTableButton"
        />
      </div>
    </div>
    <SchemaVirtualList
      :style="scrollerStyle"
      :filteredRows="filteredRows"
      :minimal="vProps.minimal ?? false"
      @toggled-arrow="handleToggleArrow($event)"
      @map-to="mapTo($event.event, $event.variable)"
      @dblclick-on-schema-button="$emit('dblclick-on-schema-button', $event)"
    />
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
/* eslint-disable no-useless-escape */
/* eslint-disable object-curly-newline */
/* eslint-disable max-len */
/* eslint-disable no-constant-condition */

import Fuse from 'fuse.js';
import { isEqual } from 'lodash';
import { mapGetters } from 'vuex';

import Input from '@/components/Common/Input.vue';
import Button from '@/components/Common/Button/Button.vue';

import arrayIcon from '@/assets/icons/icon-type-list.svg';
import dictionaryIcon from '@/assets/icons/icon-dictionary.svg';
import stringIcon from '@/assets/icons/icon-type-string.svg';
import numberIcon from '@/assets/icons/icon-type-number.svg';
import booleanIcon from '@/assets/icons/icon-type-boolean.svg';
import tableIcon from '@/assets/icons/icon-table.svg';
import githubLogo from '@/assets/logos/github.svg';

import * as mapToTable from '@/logic/paneMenu/mapToTable';

import SchemaVirtualList from './SchemaVirtualList.vue';

export default {
  name: 'InsertSchemaMenu',
  components: {
    Input,
    Button,
    SchemaVirtualList,
  },
  props: {
    vProps: Object,
  },
  emits: ['dblclick-on-schema-button'],
  data() {
    return {
      isOn: true,
      variableNameId: null,
      variableName: '',
      filteredRows: [],
      shownRows: [],
      allRows: [],
      defaultContainerStyle: {
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        // maxHeight: '40vh',
      },
      scrollerStyle: {
        flexGrow: '1',
        minHeight: '0',
        scrollPaddingBottom: '12px',
        scrollPaddingTop: '6px',
        overflow: 'hidden auto',
      },
      sectionZeroStyle: {
        padding: '6px 0',
      },
      sectionOneStyle: {
        padding: '6px 0px',
        display: 'flex',
        flexDirection: 'column',
        margin: '0 14px',
        width: 'calc(100% - 28px)',
      },
      sectionOneStyleBasic: {
        padding: '6px 12px',
        margin: '8px 0px',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        flexShrink: 0,
      },
      inputContainerstyle: {
        display: 'flex',
        flexDirection: 'column',
        // alignItems: 'center',
        gap: '12px',
        lineHeight: '1.2',
        userSelect: 'none',
        minHeight: '28px',
        fontSize: '14px',
        flex: '1 1 auto',
        margin: '0 14px',
        width: 'calc(100% - 28px)',
      },
      textStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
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
      arrayIcon,
      dictionaryIcon,
      stringIcon,
      numberIcon,
      booleanIcon,
      tableIcon,
    };
  },
  computed: {
    fromTable() {
      return this.vProps.source === 'table';
    },
    fromQuery() {
      return this.vProps.source === 'query';
    },
    responseObject() {
      if (this.vProps.responseObject) return this.vProps.responseObject;
      return {};
    },
    isResponseArray() {
      return Array.isArray(this.responseObject);
    },
    showAddNewTableButton() {
      if (this.vProps.minimal) return false;
      if (this.isResponseArray && this.responseObject.length > 0) return true;
      if (typeof this.responseObject === 'object' && this.responseObject != null) return true;
      return false;
    },
    tablesInPage() {
      const blocks = this.pageObject(this.currPageId)?.properties?.contains ?? [];
      const tableIds = blocks.filter((id) => this.pageObject(id)?.pageSubtype === 'table');
      const tables = tableIds.map((id) => ({
        name: this.dfName(id),
        pageId: id,
        shortcut: 'Table',
      })).filter((table) => table.name != null && table.name !== '');
      return tables;
    },
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
      };
    },
    sectionTitleStyle() {
      return {
        ...this.defaultSectionTitleStyle,
        color: this.appTheme.subtitleText,
      };
    },
    ...mapGetters('modernPages', ['pageObject', 'currPageId']),
    ...mapGetters('modernTables', ['dfName', 'headerIDsFromTableDock']),
    ...mapGetters('modernTables', ['tableDataAllRows']),
  },
  watch: {
    variableName(newVal) {
      if (this.variableNameId != null) {
        window.clearTimeout(this.variableNameId);
      }
      this.variableNameId = window.setTimeout(() => { this.updateFilteredResults(newVal); }, 100);
    },
    responseObject(newVal, oldVal) {
      if (isEqual(newVal, oldVal)) return;
      this.allRows = this.getAllRows();
      this.shownRows = this.allRows.filter((x) => x.level === 0);
      this.filteredRows = this.shownRows;
    },
  },
  methods: {
    updateFilteredResults(newVal) {
      this.filteredRows = this.searchInVariables(newVal);
    },
    isComposite(variable) {
      if (variable == null) return false;
      return typeof variable === 'object';
    },
    getIconForVariable(variable) {
      if (this.isComposite(variable)) {
        if (Array.isArray(variable)) return this.arrayIcon;
        return this.dictionaryIcon;
      }
      if (typeof variable === 'number') return this.numberIcon;
      if (typeof variable === 'boolean') return this.booleanIcon;
      return this.stringIcon;
    },
    getNumKeys(variable) {
      if (!this.isComposite(variable)) return 0;
      return Object.keys(variable).length;
    },
    searchInVariables(searchTerm) {
      if (searchTerm === '') return this.shownRows;

      const options = {
        includeScore: true,
        ignoreLocation: true,
        keys: [
          {
            name: 'title',
            weight: 1,
          },
          {
            name: 'subtitle',
            weight: 1,
          },
          // {
          //   name: 'keyPathString',
          //   weight: 1,
          // },
        ],
      };

      const fuse = new Fuse(this.allRows, options);
      const fuseResult = fuse.search(searchTerm);
      const result = (fuseResult.filter((x) => x.score <= 0.1)).map((x) => x.item);
      return result;
    },
    handleToggleArrow(variable) {
      const idx = this.getIndexOfKeyPathInAllRows(variable.keyPathString);
      if (idx === -1) return;
      this.allRows[idx].isOpen = !this.allRows[idx].isOpen;
      this.shownRows = this.getShownRows(this.responseObject, []);
      this.filteredRows = this.shownRows;
    },
    getStringRepresentation(variable) {
      if (variable == null) return 'null';
      return variable.toString();
    },
    constructListFromTree(object, keyPath) {
      const keys = Object.keys(object);
      let result = [];
      keys.forEach((k) => {
        const isComposite = this.isComposite(object[k]);
        if (!isComposite) {
          result.push({
            title: k,
            subtitle: this.getStringRepresentation(object[k]),
            icon: this.getIconForVariable(object[k]),
            level: keyPath.length,
            isComposite,
            isOpen: false,
            keyPath: [...keyPath, k],
            keyPathString: [...keyPath, k].join(', '),
          });
          return;
        }
        const numKeys = this.getNumKeys(object[k]);
        const isArray = Array.isArray(object[k]);
        let subtitle;
        if (isArray) {
          subtitle = `[${numKeys}]`;
        } else {
          subtitle = `{${numKeys}}`;
        }
        result.push({
          title: k,
          subtitle,
          icon: this.getIconForVariable(object[k]),
          level: keyPath.length,
          isComposite,
          isArray,
          isOpen: false,
          keyPath: [...keyPath, k],
          keyPathString: [...keyPath, k].join(', '),
        });
        const newResult = this.constructListFromTree(object[k], [...keyPath, k]);
        result = [...result, ...newResult];
      });
      return result;
    },
    getAllRows() {
      return this.constructListFromTree(this.responseObject, []);
    },
    getIndexOfKeyPathInAllRows(pathString) {
      return this.allRows.map((x) => x.keyPathString).indexOf(pathString);
    },
    getShownRows(object, keyPath) {
      const keys = Object.keys(object);
      let result = [];
      keys.forEach((k) => {
        const isComposite = this.isComposite(object[k]);
        const idx = this.getIndexOfKeyPathInAllRows([...keyPath, k].join(', '));
        result.push(this.allRows[idx]);
        if (!isComposite) return;
        if (this.allRows[idx].isOpen) {
          const newResult = this.getShownRows(object[k], [...keyPath, k]);
          result = [...result, ...newResult];
        }
      });
      return result;
    },
    escapePressed() {
      this.$store.dispatch('modernPages/popStickyMenu');
    },
    async addNewTable(variable) {
      const { keyPath = [] } = variable;
      let object = this.responseObject;
      for (let i = 0; i < keyPath.length; i += 1) {
        object = object[keyPath[i]];
      }

      const { result, columnNames } = mapToTable.getRepresentativeDataAsArrayOfArrays(object, this.vProps.keys ?? []);

      const queryConfig = mapToTable.constructSourceConfigFromSchema(this.vProps, { variable });
      await mapToTable.addNewTable(this, { result, underlyingObject: object, columnNames, vProps: this.vProps, query: queryConfig, hasCompositeColumns: true });
    },
    constructListFromSelectedVariable(keyPath) {
      const result = [];
      const biggerList = this.responseObject;
      const [index, ...other] = keyPath;

      for (let j = 0; j < biggerList.length; j += 1) {
        const newKeyPath = [j, ...other];
        let object = this.responseObject;
        for (let i = 0; i < newKeyPath.length; i += 1) {
          object = object[newKeyPath[i]];
        }
        result.push(object);
      }
      return result;
    },
    addToTable(variable, item) {
      if (this.vProps.source !== 'table') {
        // handle the case where we are adding to a table from a query result
        const { keyPath = [] } = variable;
        const tableId = item.pageId;
        const newColumnName = keyPath.join('.');
        let object = this.responseObject;
        for (let i = 0; i < keyPath.length; i += 1) {
          object = object[keyPath[i]];
        }

        // if responseObject is a list, iterate over all its elements to get the result
        if (Array.isArray(this.responseObject)) {
          object = this.constructListFromSelectedVariable(keyPath);
        }

        const newColumnValues = mapToTable.getRepresentativeDataForAddNewColumn(object).map((res) => mapToTable.getReducedRepresentation(res, ''));
        this.emitter.emit('add-new-column-to-table', { tableId, newColumnName, newColumnValues, action: 'addNewColumnFromQueryMapping' });
        return;
      }

      // vProps.source is now table
      const { keyPath } = variable;
      const { row, col } = this.vProps.sourceConfig;
      const tableId = this.vProps.sourceId;
      const asArray = item?.id === 'asArray';
      let newColumnName = keyPath.join('.');
      if (asArray) {
        newColumnName = ['all', ...keyPath.slice(1)].join('.');
      }

      this.emitter.emit('add-new-column-to-table', {
        tableId,
        row, // rowIndex
        col, // columnIndex
        keyPath,
        newColumnName,
        icon: this.vProps.sourceConfig?.icon ?? mapToTable.getLogoForCompositeColumn(this.vProps.sourceConfig?.api),
        asArray,
        acion: 'addNewColumnFromCompositeMapping',
      });
    },
    mapTo(event, variable) {
      const anchor = event.currentTarget.getBoundingClientRect();
      const addSiblings = [];

      let items = [];
      if (this.fromTable) {
        items.push({
          name: this.vProps.sourceConfig?.dfName,
          shortcut: 'Table',
          pageId: this.vProps.sourceId,
        });

        if (!variable.isComposite && mapToTable.doesKeyPathStartWithNumber(variable?.keyPath)) {
          addSiblings.push({
            name: this.vProps.sourceConfig?.dfName,
            shortcut: 'Table',
            pageId: this.vProps.sourceId,
          });
        }
      }

      if (this.fromQuery) {
        items = [...this.tablesInPage];
      }

      const componentData = {
        items,
        addNew: variable.isComposite,
        addSiblings,
        variable,
      };

      if (componentData.items.length === 0 && !componentData.addNew) return;

      const component = {
        name: 'InsertMapMenu',
        props: componentData,
      };

      this.showPopup(component, anchor, 250);
    },
    handleClickOnInsertMapMenu(request) {
      this.hidePopup();
      const { variable, action, item } = request;
      if (action === 'addToExisting') {
        this.addToTable(variable, item);
        return;
      }
      if (action === 'addToExistingAsArray') {
        this.addToTable(variable, item);
        return;
      }
      if (action === 'addNewTable') {
        this.addNewTable(variable);
      }
    },
  },
  created() {
    this.emitter.on('clicked-on-insert-map-menu', this.handleClickOnInsertMapMenu);
  },
  mounted() {
    this.allRows = this.getAllRows();
    this.shownRows = this.allRows.filter((x) => x.level === 0);
    this.filteredRows = this.shownRows;
  },
  unmounted() {
    this.emitter.off('clicked-on-insert-map-menu', this.handleClickOnInsertMapMenu);
  },
};
</script>
