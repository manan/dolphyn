<template>
  <div :style="containerStyle">
    <HeadingComponent
      text="Group for"
      icon="icon-view-table"
      :target='viewObjectLocal.name'
      :helpLink="docs.table.group"
    />
    <div v-if="groups.length <= 0" :style="sectionStyle">
      <div :style="emptyContainerStyle">
        <div>Create a group to:</div>
        Count items bought by a customer.
        <br />
        Sum revenue from a specific region.
      </div>
    </div>
    <div v-else :style="innerContainerStyle">
      <div :style="leftScrollerStyle">
        <div :style="sectionTitleStyle">Columns</div>
        <Draggable v-if="areGroupColumnsDraggable" v-model="groupColumnRowsForDraggable">
          <template #items="{ item, index, dragging }">
            <GroupColumnRow
              :key="item.id"
              :tableId="id"
              :index="index"
              :miniOperation="item"
              :context="contextGroupColumn"
              :dragging="dragging"
              @did-delete-row="deleteOperationAt"
              @update-values="updateValues($event)"
            />
          </template>
        </Draggable>
        <div v-else>
          <GroupColumnRow
            v-for="(miniOperation, idx) in groupColumnRows"
            :key="miniOperation.id"
            :tableId="id"
            :index="idx"
            :miniOperation="miniOperation"
            :context="contextGroupColumn"
            @did-delete-row="deleteOperationAt"
            @update-values="updateValues($event)"
          />
        </div>
        <div :style="sectionStyle">
          <!-- <ContextMenuButton
            title="Add a column"
            :iconPath="imgSrcPath('icon-add-blue')"
            :isBlue="true"
            @click="addGroupColumnRow()"
          /> -->
          <ContextMenuButton
            title="Add a column"
            :isBlue="true"
            @click="addGroupColumnRow()"
          />
        </div>
      </div>
      <div :style="rightScrollerStyle">
        <div :style="sectionTitleStyle">Aggregations</div>
        <Draggable v-if="areGroupAggregationsDraggable" v-model="groupAggregationRowsForDraggable">
          <template #items="{ item, index, dragging }">
            <GroupAggregationRow
              :key="item.id"
              :tableId="id"
              :index="index"
              :miniOperation="item"
              :context="contextGroupAggregation"
              :dragging="dragging"
              @did-delete-row="deleteOperationAt"
              @update-values="updateValues($event)"
            />
          </template>
        </Draggable>
        <div v-else>
          <GroupAggregationRow
            v-for="(miniOperation, idx) in groupAggregationRows"
            :key="miniOperation.id"
            :tableId="id"
            :index="idx"
            :miniOperation="miniOperation"
            :context="contextGroupAggregation"
            @did-delete-row="deleteOperationAt"
            @update-values="updateValues($event)"
          />
        </div>
        <div :style="sectionStyle">
          <!-- <ContextMenuButton
            title="Add an aggregation"
            :iconPath="imgSrcPath('icon-add-blue')"
            :isBlue="true"
            @click="addGroupAggregationRow()"
          /> -->
          <ContextMenuButton
            title="Add an aggregation"
            :isBlue="true"
            @click="addGroupAggregationRow()"
          />
        </div>
      </div>
    </div>
    <footer v-if="groups.length <= 0" style="flex-shrink: 0;">
      <div :style="addContainerStyle">
        <!-- <ContextMenuButton
          title="Create a group"
          :iconPath="imgSrcPath('icon-add-blue')"
          :isBlue="true"
          @click="addGroup"
        /> -->
        <ContextMenuButton
          title="Create a group"
          :isBlue="true"
          @click="addGroup"
        />
      </div>
    </footer>
  </div>
</template>

<script>
/* eslint-disable no-param-reassign */
/* eslint-disable max-len */

import { mapGetters } from 'vuex';
import { isEqual } from 'lodash';

import * as helpers from '@/helpers/commonFunctions';
import * as tableFunctions from '@/helpers/tableFunctions';

import HeadingComponent from '@/components/Common/HeadingComponent.vue';
import ContextMenuButton from '@/components/Common/Button/ContextMenuButton.vue';
import Draggable from '@/components/Common/Draggable.vue';

import GroupColumnRow from './GroupColumnRow.vue';
import GroupAggregationRow from './GroupAggregationRow.vue';

import * as tableActions from '@/logic/tableHelpers/tableActions';

export default {
  name: 'Group',
  components: {
    HeadingComponent,
    ContextMenuButton,
    GroupColumnRow,
    GroupAggregationRow,
    Draggable,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      areGroupColumnsDraggable: true,
      areGroupAggregationsDraggable: true,
      mountComplete: false,
      contextGroupColumn: 'groupColumnRows',
      contextGroupAggregation: 'groupAggregationRows',
      operationName: 'groupBy',
      groups: [JSON.parse(JSON.stringify(tableFunctions.defaultGroupOperation))],
      defaultContainerStyle: {
        display: 'flex',
        flexDirection: 'column',
        minWidth: '540px',
        maxWidth: 'calc(100vw - 24px)',
        height: '100%',
        maxHeight: '40vh',
      },
      defaultInnerContainerStyle: {
        display: 'flex',
        flexGrow: '1',
        overflow: 'hidden',
      },
      scrollerStyle: {
        overflow: 'hidden auto',
        marginRight: '0',
        marginBottom: '0',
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
    };
  },
  computed: {
    ...mapGetters('modernTables', ['dfName', 'groupByOperations', 'viewObject']),
    ...mapGetters('codeEnv', ['varDataFrameList']),
    groupColumnRowsForDraggable: {
      get() {
        return this.groupColumnRows;
      },
      set(value) {
        if (isEqual(this.groupColumnRows, value)) return;
        if (this.groupColumnRows.length !== value.length) return;
        // console.log(value);
        this.reorderGroup({ value, context: this.contextGroupColumn });
      },
    },
    groupAggregationRowsForDraggable: {
      get() {
        return this.groupAggregationRows;
      },
      set(value) {
        if (isEqual(this.groupAggregationRows, value)) return;
        if (this.groupAggregationRows.length !== value.length) return;
        // console.log(value);
        this.reorderGroup({ value, context: this.contextGroupAggregation });
      },
    },
    // one group only has one operation
    groupAggregationRows() {
      if (this.groups.length === 0) return [];
      return this.groups[0].groupAggregationRows;
    },
    groupColumnRows() {
      if (this.groups.length === 0) return [];
      return this.groups[0].groupColumnRows;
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
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.popupBackground,
      };
    },
    innerContainerStyle() {
      if (this.groups.length <= 0) {
        return this.defaultInnerContainerStyle;
      }

      return {
        ...this.defaultInnerContainerStyle,
        marginTop: '1px',
        boxShadow: `${this.appTheme.border} 0px -1px 0px`,
        // height: '295px',
      };
    },
    emptyContainerStyle() {
      return {
        ...this.defaultEmptyContainerStyle,
        color: this.appTheme.subtitleText,
      };
    },
    leftScrollerStyle() {
      return {
        ...this.scrollerStyle,
        width: '208px',
        flexGrow: '0',
        flexShrink: '0',
      };
    },
    rightScrollerStyle() {
      return {
        ...this.scrollerStyle,
        boxShadow: `${this.appTheme.border} 1px 0px 0px inset`,
        flexGrow: '1',
      };
    },
    addContainerStyle() {
      return {
        ...this.sectionStyle,
        marginTop: '1px',
        boxShadow: `${this.appTheme.border} 0px -1px 0px`,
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
    addGroupColumnRow() {
      this.groups[0].groupColumnRows.push({
        id: helpers.guid(),
        selectedColumn: null,
        key: helpers.guid(),
      });
    },
    addGroupAggregationRow() {
      this.groups[0].groupAggregationRows.push({
        id: helpers.guid(),
        selectedColumn: null,
        selectedAggregation: null,
        key: helpers.guid(),
      });
    },
    deleteOperationAt({ id, context }) {
      // context is either groupAggregationRows OR groupColumnRows
      const idx = this.groups[0][context].map((x) => x.id).indexOf(id);
      if (idx === -1) return;
      this.groups[0][context].splice(idx, 1);
      tableActions.setPropertyForTable(this, 'dataPullCompleteForColumnInfo', false);
      tableActions.takeTableAction(this, this.operationName, { operation: this.groups[0] });
    },
    checkIfNumAggOnStringColumn(miniOperation) {
      const { selectedAggregation, selectedColumn } = miniOperation;
      if (selectedAggregation?.id !== 'sum' && selectedAggregation?.id !== 'average') return false;
      if (helpers.isObjectNullOrEmpty(selectedColumn)) return false;
      const { type } = selectedColumn;
      if (type === 'Number' || type === 'Boolean') return false;
      return true;
    },
    updateValues({ miniOperation, context }) {
      // context is either groupAggregationRows OR groupColumnRows
      // console.log({ miniOperation, context });
      const idx = this.groups[0][context].map((x) => x.id).indexOf(miniOperation.id);
      if (idx === -1) return;

      // console.log(this.groups[0][context][idx]);
      // do not update group operations array if value hasn't really changed
      if (isEqual(this.groups[0][context][idx], miniOperation)) return;

      this.groups[0][context][idx] = {
        ...this.groups[0][context][idx],
        ...miniOperation,
      };

      if (!this.mountComplete) return;

      // check if user is trying to do numerical agg on a string column
      // if yes, do not save this operation in vuex - and show a simple error message to the user
      if (context === this.contextGroupAggregation && this.checkIfNumAggOnStringColumn(miniOperation)) {
        this.emitter.emit('table-query-has-error', { id: this.id, error: 'Can not use numerical aggregations on string column' });
        return;
      }

      tableActions.setPropertyForTable(this, 'dataPullCompleteForColumnInfo', false);
      tableActions.takeTableAction(this, this.operationName, { operation: this.groups[0] });
    },
    reorderGroup({ value, context }) {
      value.forEach((miniOperation, idx) => {
        this.groups[0][context][idx] = {
          ...miniOperation,
        };
      });
      tableActions.setPropertyForTable(this, 'dataPullCompleteForColumnInfo', false);
      tableActions.takeTableAction(this, this.operationName, { operation: this.groups[0] });
    },
  },
  created() {
    if (this.groupByOperations(this.id).length > 0) {
      this.groups = this.groupByOperations(this.id);
    }
    this.emitter.emit('block-editor-scroll');
  },
  mounted() {
    this.mountComplete = true;
  },
  beforeUnmount() {
    this.emitter.emit('unblock-editor-scroll');
  },
};
</script>
