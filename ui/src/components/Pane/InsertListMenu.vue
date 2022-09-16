<template>
  <div :style="containerStyle">
    <div :style="scrollerStyle">
      <div :style="sectionZeroStyle" v-if="!vProps.hasConfig">
        <div :style="inputContainerstyle">
          <Input
            :focused="focusIndex === -1"
            :placeholder="vProps.placeholder ?? 'Search items'"
            v-model="variableName"
            :hasCloseButton="true"
            :clearInputOnEscape="true"
            @keydown.esc.stop="exitMenu"
            @keydown.down.prevent="shuffleDown"
            @keydown.up.prevent
            @click="focusIndex = -1"
            tabindex="-1"
          />
        </div>
      </div>
      <MenuVirtualList
        v-if="!vProps.hasConfig"
        :style="{ ...sectionOneStyle, height: 'calc(100% - 48px)' }"
        :filteredRows="filteredRowsForMenu"
        :focusIndex="focusIndex"
        @click-on-button="handleClickOnMenuButton($event)"
        @keydown.down.stop="shuffleDown"
        @keydown.up.stop="shuffleUp"
      />
      <LoaderCircle
        v-if="vProps.hasConfig && showLoader"
        :size="20"
      />
      <div v-show="vProps.hasConfig && !showLoader"
        :style="{ ...sectionOneStyle, height: 'calc(100% - 60px)' }">
        <IntegrationFormItem
          v-for="row, idx in filteredRowsForMenu"
          :key="row.id"
          :config="row"
          @click.stop="handleClickOnMenuButton(row)"
          :style="formItemStyle"
          :formCount="formCount"
          :errorForced="idx === filteredRowsForMenu.length - 1 ? error : ''"
        >
          <template v-slot:control>
            <Toggle
              :isOn="row.value"
              @click.stop="row.value = !row.value"
              v-if="row.type === 'boolean'"
            />
            <Select
              :selectedOption="getSelectedOption(row)"
              :options="row.options"
              :showUnselectOption="true"
              @selected-option="setSelectedValue($event, row)"
              v-else-if="row.type === 'select'"
              :style="selectStyle"
            />
            <MultiSelect
              :selectedOptions="getSelectedOptions(row)"
              :options="row.options"
              @selected-options="setSelectedValue($event, row)"
              :isMultiSelect="true"
              v-else-if="row.type === 'multiSelect'"
              :style="selectStyle"
            />
            <HybridInput
              :focused="true"
              :selected="true"
              v-model="row.value"
              :hasHelpText="row.help != null"
              :id="row.id"
              v-else-if="['text', 'number', 'header', 'param'].includes(row.type)"
              :placeholder="`Enter ${row.type}`"
              @keyup.enter="submitResults()"
              tabindex="0"
              @update:contentArray="handleUpdateContentArray(row, $event)"
              @update:configArray="handleUpdateConfigArray(row, $event)"
              :contentArraySaved="row.contentArraySaved ?? []"
              :configArraySaved="row.configArraySaved ?? []"
            />
            <DatePicker
              v-model="row.value"
              v-else-if="row.type === 'date'"
            />
            <!-- <SQLForm
              v-else-if="row.type === 'sql'"
              :config="row"
              :service="vProps.displayId"
              v-model="row.value"
              @selected-connection-id="updateConnectionId($event)"
              @edited-column-names="updateColumnNames($event)"
            /> -->
          </template>
        </IntegrationFormItem>
      </div>
      <div :style="footerStyle" v-if="vProps.hasConfig && !showLoader">
        <Button :title="'Cancel'" :hasBorder="true" @click.stop="exitMenu()" />
        <Button
          :title="'Get results'"
          :purpose="'primary'"
          @click.stop="submitResults()"
          style="height: 28px;"
        />
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-await-in-loop */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
/* eslint-disable prefer-spread */
/* eslint-disable arrow-body-style */
/* eslint-disable no-useless-escape */
/* eslint-disable no-constant-condition */

import Fuse from 'fuse.js';
import { mapGetters } from 'vuex';
import { cloneDeep } from 'lodash';

import Input from '@/components/Common/Input.vue';
import HybridInput from '@/components/Common/HybridInput.vue';

import IntegrationFormItem from '@/components/Common/Button/IntegrationFormItem.vue';

import Toggle from '@/components/Common/Toggle.vue';
import Button from '@/components/Common/Button/Button.vue';
import Select from '@/components/Common/Select/Select.vue';
import MultiSelect from '@/components/Common/Select/MultiSelect.vue';

import DatePicker from '@/components/Common/DatePicker.vue';
import LoaderCircle from '@/components/Common/LoaderCircle.vue';

import * as insertsAPI from '@/apis/inserts';

import * as tableMetadata from '@/logic/tableHelpers/tableMetadata';

import MenuVirtualList from './MenuVirtualList.vue';
// import SQLForm from './SQL/SQLForm.vue';

import * as mapToTable from '@/logic/paneMenu/mapToTable';
import * as apiFormHandlers from '@/logic/paneMenu/apiFormHandlers';
import * as customAPIForm from '@/logic/paneMenu/customAPIForm';
import * as helpersForAPIQueries from '@/logic/paneMenu/helpersForAPIQueries';
import * as routinesForAPIQueries from '@/logic/paneMenu/routinesForAPIQueries';

export default {
  name: 'InsertListMenu',
  components: {
    Input,
    IntegrationFormItem,
    Toggle,
    Button,
    Select,
    MultiSelect,
    DatePicker,
    HybridInput,
    LoaderCircle,
    MenuVirtualList,
    // SQLForm,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      error: '',
      focusIndex: -1,
      formCount: 0,
      columnNames: [],
      connectionId: null,
      dataFromTableProbe: [],
      showLoader: false,
      variableName: '',
      filteredRowsForMenu: [],
      allRows: [],
      defaultContainerStyle: {
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: '1',
        flexShrink: '1',
        minWidth: '180px',
        maxWidth: 'calc(100vw - 24px)',
        height: '100%',
        maxHeight: '100%',
        padding: '4px 0px',
      },
      scrollerStyle: {
        flexGrow: '1',
        // overflow: 'hidden auto',
        display: 'flex',
        flexDirection: 'column',
        maxHeight: '100%',
      },
      sectionZeroStyle: {
        padding: '6px 0',
        // marginTop: '8px',
      },
      sectionOneStyle: {
        padding: '6px 12px',
        margin: '8px 0px',
        display: 'flex',
        flexDirection: 'column',
        // gap: '4px',
        flexGrow: 1,
        flexShrink: 0,
        overflow: 'hidden auto',
        // height: '500px',
      },
      inputContainerstyle: {
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.2',
        width: 'calc(100% - 28px)',
        userSelect: 'none',
        minHeight: '28px',
        fontSize: '0.875rem',
        margin: '0 14px',
        flex: '1 1 auto',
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
      formItemStyle: {
        marginBottom: '24px',
      },
      selectStyle: {
        maxWidth: 'none',
        textTransform: 'capitalize',
        marginRight: '0px',
      },
      fuseOptions: {
        shouldSort: true,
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
        ],
      },
    };
  },
  computed: {
    isAuthorized() {
      if (!this.vProps.hasConfig) return true;
      if (this.oauthConnections.includes(this.service)) return true;
      return false;
    },
    service() {
      if (!this.vProps.hasConfig) return null;
      if (this.vProps.displayId === 'snowflake' || this.vProps.displayId === 'bigQuery') return this.vProps.displayId;
      return this.vProps.backButtonId;
    },
    configRows() {
      if (this.connectionId == null) return [];
      const config = this.configObject(this.connectionId);
      return config?.props;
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
    footerStyle() {
      return {
        display: 'flex',
        justifyContent: 'flex-end',
        padding: '12px',
        borderTop: `1px solid ${this.appTheme.border}`,
        gap: '4px',
        minHeight: '53px',
      };
    },
    tablesInPage() {
      const blocks = this.pageObject(this.currPageId)?.properties?.contains ?? [];
      const tableIds = blocks.filter((id) => this.pageObject(id)?.pageSubtype === 'table');
      const tables = tableIds.map((id) => ({
        name: this.dfName(id),
        pageId: id,
        iconPath: this.tableIcon,
        type: 'DataFrame',
      }));
      return tables;
    },
    customAPIConnections() {
      return this.allData.filter((x) => x.pageSubtype === 'customAPI');
    },
    datadogAPIConnections() {
      return this.allData.filter((x) => x.pageSubtype === 'datadog');
    },
    zendeskAPIConnections() {
      return this.allData.filter((x) => x.pageSubtype === 'zendesk');
    },
    upsAPIConnections() {
      return this.allData.filter((x) => x.pageSubtype === 'ups');
    },
    allData() {
      return this.allComponents('data') ?? [];
    },
    ...mapGetters('modernPages', ['pageObject', 'currPageId']),
    ...mapGetters('modernPages', ['allComponents', 'configObject']),
    ...mapGetters('modernTables', ['dfName', 'tableDataForPage', 'headerIDs', 'filteredRows']),
    ...mapGetters('modernTables', ['totalRows', 'headerIDs', 'headerStatus', 'headerIDsFromTableDock']),
    ...mapGetters('modernTables', ['tableDataAllRows']),
    ...mapGetters('user', ['userData']),
    ...mapGetters('misc', ['queryData']),
    ...mapGetters('integrations', ['oauthConnections']),
    ...mapGetters('codeEnv', ['varDataFrameList', 'varList']),
  },
  watch: {
    variableName(newVal) {
      this.filteredRowsForMenu = this.searchInVariables(newVal);
    },
    error() {
      this.emitter.emit('query-error', this.error);
    },
  },
  methods: {
    getDatadogConnectionId() {
      return this.datadogAPIConnections[0]?.pageId;
    },
    getZendeskConnectionId() {
      return this.zendeskAPIConnections[0]?.pageId;
    },
    getUPSConnectionId() {
      return this.upsAPIConnections[0]?.pageId;
    },
    searchInVariables(searchTerm) {
      if (searchTerm === '') return this.allRows;
      const fuse = new Fuse(this.allRows, this.fuseOptions);
      const fuseResult = fuse.search(searchTerm);
      const result = (fuseResult.filter((x) => x.score <= 0.1)).map((x) => x.item);
      if (this.allRows?.[0]?.backButtonId === 'insert') {
        result.push(...this.searchNested(searchTerm));
      }
      return result;
    },
    searchNested(searchTerm) {
      const result = [];
      const rowsToUse = [];
      let numResults = 0;
      this.allRows.forEach((row) => {
        if (row?.children) {
          rowsToUse.push(...row.children);
        }
      });
      const fuse = new Fuse(rowsToUse, this.fuseOptions);
      const fuseResult = fuse.search(searchTerm);
      const resultForRow = (fuseResult.filter((x) => x.score <= 0.1)).map((x) => x.item);
      numResults += resultForRow.length;
      for (let i = 0; i < Math.min(resultForRow.length, 50); i += 1) {
        result.push(resultForRow[i]);
      }
      return result;
    },
    shuffleDown() {
      this.focusIndex = Math.min(this.focusIndex + 1, this.filteredRowsForMenu.length - 1);
    },
    shuffleUp() {
      this.focusIndex -= 1;
    },
    handleClickOnMenuButton(row) {
      if (this.vProps.hasConfig) return;
      row = cloneDeep(row);
      this.$store.dispatch('modernPages/pushStickyMenu', {
        name: 'InsertListMenu',
        displayName: row.title,
        context: {
          ...row,
          hasBackButton: true,
          hasCloseButton: true,
          backButtonId: row.backButtonId,
          placeholder: row.placeholder,
          subtitle: row.subtitle,
          pageId: this.currPageId,
          allRows: row.children,
          displayId: row.id,
          hasConfig: row.hasConfig,
          queryFunction: row.queryFunction ?? (() => ''),
          keys: row.keys ?? [],
        },
      });
    },
    async handleIteratorArgs(iteratorArgs, pathArgs, queryArgs, queryFunction, objectForAPI) {
      const { tableId } = apiFormHandlers.getTableInfoForIteratorArg(iteratorArgs[0], this.tablesInPage);
      const totalRowsInTable = this.totalRows(tableId);
      const columnId = tableMetadata.getColumnIdFromShownColumnIndex({
        id: tableId,
        headerIDList: this.headerIDs(tableId),
        headerStatusList: this.headerStatus(tableId),
      }, apiFormHandlers.getColumnIndexForIteratorArg(this, iteratorArgs[0]));

      const columnPromiseConfig = [];

      for (let i = 1; i <= totalRowsInTable; i += 1) {
        columnPromiseConfig.push({
          ...objectForAPI,
          service: this.service,
          userId: this.userData.userId,
          pathArgs,
          queryArgs,
          iteratorArgs,
          displayId: this.vProps.displayId,
          columnId,
          connectionId: this.connectionId,
        });
      }

      const resultOverAllRows = columnPromiseConfig.map((conf) => '');

      const newColumnValues = resultOverAllRows.map((res) => mapToTable.getReducedRepresentation(res, (this.vProps.keys ?? []).join('.')));

      // add regular column to table with representative strings
      this.emitter.emit('add-new-column-to-table', {
        tableId,
        newColumnName: this.vProps.displayId,
        newColumnValues,
        dataForComposite: {
          icon: mapToTable.getLogoForCompositeColumn(this.vProps.backButtonId),
          data: resultOverAllRows,
          keys: this.vProps.keys ?? [],
          config: columnPromiseConfig, // config to get actual value OR recreate values
          hasPromises: true,
        },
        action: 'addNewColumnFromIteratorQuery',
      });

      this.$store.dispatch('modernPages/popStickyMenu');
    },
    handleReadinessCheck() {
      let isReady = true;
      for (let i = 0; i < this.allRows.length; i += 1) {
        const row = this.allRows[i];
        if (row.isRequired && !row.hidden && (row.value === '' || row.value == null)) {
          isReady = false;
          this.allRows[i].error = 'Missing value';
        } else {
          this.allRows[i].error = '';
        }
      }
      return isReady;
    },
    async submitResults() {
      const isReady = this.handleReadinessCheck();
      this.formCount += 1;
      if (!isReady) return;

      // if service requires a connection id
      if (routinesForAPIQueries.servicesWithConnectionIDs.includes(this.service)) {
        if (this.connectionId == null) {
          this.error = 'Select a connection to get results.';
          return;
        }
      }

      const objectForAPI = routinesForAPIQueries.constructObjectForAPIFromComponent(this.service, this.configRows, this.vProps, this.connectionId, this.varList);

      // safe object omits keys with sensitive data - because this object will be saved in db to be able to reconstruct this api query in future
      const safeObjectForAPI = helpersForAPIQueries.omitKeysFromObject(objectForAPI, ['info']);

      const queryFunction = this.vProps.queryFunction;
      const queryArgs = this.vProps.allRows.filter((row) => apiFormHandlers.isQueryArg(row)).filter((row) => apiFormHandlers.isValueSet(row.value)).map((row) => ({ id: row.id, value: apiFormHandlers.getUsableValueFromConfig(row) }));
      const pathArgs = this.vProps.allRows.filter((row) => apiFormHandlers.isPathArg(row)).map((row) => apiFormHandlers.getUsableValueFromConfig(row));
      const iteratorArgs = [...pathArgs, ...queryArgs].filter((arg) => apiFormHandlers.isIteratorArg(arg));
      if (iteratorArgs.length > 0) {
        if (!apiFormHandlers.areAllIteratorArgsFromTheSameTable(iteratorArgs, this.tablesInPage)) {
          this.error = 'Can not use iterators from multiple tables.';
          return;
        }

        if (iteratorArgs.length > 1) {
          this.error = 'Can not use multiple iterators.';
          return;
        }

        this.showNotification({
          text: 'Iterators used in query. Adding a new column.',
          hangTime: 1000,
        });
        await this.handleIteratorArgs(iteratorArgs, pathArgs, queryArgs, queryFunction, safeObjectForAPI);
        return;
      }

      this.showLoader = true;
      const { result, columns, error } = await routinesForAPIQueries.queryAPIService(this.service, this.userData.userId, objectForAPI);
      this.showLoader = false;
      this.error = error;
      if (error.length > 0) return;

      if (this.service === 'snowflake' || this.service === 'bigQuery') {
        const queryConfig = mapToTable.constructSourceConfig(this.vProps, { ...this.allRows[0]?.context, query: objectForAPI.query, connectionId: this.connectionId, service: this.service });

        // if this listmenu came from a table
        if (this.vProps.fromTable) {
          const tableId = this.vProps.tableId;
          await mapToTable.updateTableWithNewData(this, {
            tableId,
            result,
            columnNames: columns ?? [],
            vProps: queryConfig,
          });
          this.$store.dispatch('modernPages/popStickyMenu');
          return;
        }

        await mapToTable.addNewTable(this, { result, columnNames: columns ?? [], vProps: this.vProps, query: queryConfig, hasCompositeColumns: false });
        this.$store.dispatch('modernPages/popStickyMenu');
        return;
      }

      // for all other services, we show the schema menu (unless this query is from a table - then we just add the table)
      await this.handleResultOfInputMenu({ result, service: this.service, ...safeObjectForAPI });
    },
    // ...other refers to other stuff besid query and optional that may be needed to get this result in future
    async handleResultOfInputMenu({ result, query, optional, ...other }) {
      // TODO - if the list menu view came from a table, add/change the result direcly in the corresponding table
      if (this.vProps.fromTable) {
        const tableId = this.vProps.tableId;
        const { variable = {} } = this.vProps.sourceConfig;
        const { keyPath = [] } = variable;
        let object = result;
        for (let i = 0; i < keyPath.length; i += 1) {
          object = object[keyPath[i]];
        }

        const { result: resultList, columnNames } = mapToTable.getRepresentativeDataAsArrayOfArrays(object, this.vProps.keys ?? []);

        const queryConfig = mapToTable.constructSourceConfig(this.vProps, { variable, ...other });

        await mapToTable.updateTableWithNewData(this, {
          tableId,
          result: resultList,
          underlyingObject: object,
          columnNames,
          vProps: queryConfig,
          hasCompositeColumns: true,
        });
        this.$store.dispatch('modernPages/popStickyMenu');
        return;
      }

      this.$store.dispatch('modernPages/pushStickyMenu', {
        name: 'InsertSchemaMenu',
        displayName: 'Results from query',
        context: {
          hasBackButton: true,
          hasCloseButton: true,
          // shortcut for customAPIs to show backbutton as custom API - not using it anymore
          // backButtonId: this.vProps.backButtonId === 'customAPI' ? 'customAPI' : this.vProps.displayId,
          backButtonId: this.vProps.displayId,
          placeholder: 'Search fields...',
          subtitle: mapToTable.getSubtitleForSchema(result),
          pageId: this.currPageId,
          responseObject: result,
          keys: this.vProps.keys ?? [],
          source: 'query',
          sourceId: this.vProps.displayId,
          sourceConfig: {
            api: this.vProps.backButtonId,
            query,
            keys: this.vProps.keys ?? [],
            optional,
            allRows: this.vProps.allRows,
            userId: this.userData?.userId, // which user made this query
            ...other,
          },
        },
      });
    },
    exitMenu() {
      this.$store.dispatch('modernPages/popStickyMenu');
    },
    setSelectedValue(data, row) {
      row.value = data.value;
    },
    getSelectedOption(row) {
      if (row.value == null) return {};
      if (row.value === '') return {};
      const idx = (row.options ?? []).map((op) => op.value)?.indexOf(row.value);
      if (idx === -1) return {};
      return row.options[idx];
    },
    getSelectedOptions(row) {
      if (row.value == null) return [];
      if (row.value === '') return [];
      const result = [];
      const rowValueList = row.value.split(',');
      rowValueList.forEach((value) => {
        const idx = (row.options ?? []).map((op) => op.value)?.indexOf(value);
        if (idx === -1) return;
        result.push(row.options[idx]);
      });
      return result;
    },
    handleResultOfTableProbe(result) {
      this.dataFromTableProbe = result?.result;
    },
    updateConnectionId(value) {
      this.connectionId = value;
    },
    updateColumnNames(value) {
      this.columnNames = value;
    },
    handleUpdateContentArray(row, value) {
      row.contentArraySaved = value;
    },
    handleUpdateConfigArray(row, value) {
      row.configArraySaved = value;
    },
  },
  created() {
    this.emitter.on('result-of-table-probe', this.handleResultOfTableProbe);
  },
  mounted() {
    if (this.vProps.displayId === 'customAPI') {
      // update all rows as actual instances of custom APIs
      this.allRows = customAPIForm.buildCustomAPIRows(this.customAPIConnections);
      this.filteredRowsForMenu = this.allRows.filter((row) => !row.hidden);
      return;
    }

    if (this.service === 'datadog') {
      this.connectionId = this.getDatadogConnectionId();
    }

    if (this.service === 'zendesk') {
      this.connectionId = this.getZendeskConnectionId();
    }

    if (this.service === 'ups') {
      this.connectionId = this.getUPSConnectionId();
    }

    if (this.service === 'customAPI') {
      this.connectionId = this.vProps.displayId;
    }

    this.allRows = this.vProps.allRows ?? [];
    this.filteredRowsForMenu = this.allRows.filter((row) => !row.hidden);
  },
  unmounted() {
    this.emitter.off('result-of-table-probe', this.handleResultOfTableProbe);
  },
};
</script>
