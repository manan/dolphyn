<template>
  <div :style="containerStyle">
    <HeadingComponent
      text="Transforms for"
      icon="icon-view-table"
      :target='tableTitle'
    />
    <div :style="scrollerStyle">
      <div v-if="transforms.length <= 0" :style="sectionStyle">
        <div :style="emptyContainerStyle">
          <div>Use a Transform to:</div>
          Remove
          <span class="dolphyn-code" :style="mixinMdStyle" v-html="mdToHtml('`NaN`')" /> values.
          <br />
          Square a column.
          <br />
          Change a column type.
        </div>
      </div>
      <div v-else style="margin-bottom: 2px;">
        <TransformTableRow
          v-for="(transform, index) in transforms"
          :key="transform.key"
          :index="index"
          :indexKey="transform.key"
          :id="id"
          @did-delete-row="deleteTransformAt"
          @update-values="updateValues"
        />
      </div>
      <div :style="addContainerStyle">
        <!-- <ContextMenuButton
          title="Add a transform"
          :iconPath="imgSrcPath('icon-add-blue')"
          :isBlue="true"
          @click="addTransform"
        /> -->
        <ContextMenuButton
          title="Add a transform"
          :isBlue="true"
          @click="addTransform"
        />
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-param-reassign */
import { mapGetters } from 'vuex';
import * as logger from '@/utilities/logger';
import * as helpers from '@/helpers/commonFunctions';
import HeadingComponent from '@/components/Common/HeadingComponent.vue';
import ContextMenuButton from '@/components/Common/Button/ContextMenuButton.vue';
import TransformTableRow from './TransformTableRow.vue';

export default {
  name: 'TransformTable',
  components: {
    HeadingComponent,
    ContextMenuButton,
    TransformTableRow,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      transforms: [],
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
    };
  },
  computed: {
    ...mapGetters('modernTables', ['headerList', 'headerStatus']),
    ...mapGetters('modernTables', ['dfName']),
    ...mapGetters('codeEnv', ['varDataFrameList']),
    id() {
      return this.vProps.id;
    },
    tableTitle() {
      const dfName = this.dfName(this.id);
      return dfName ?? 'df';
    },
    containerStyle() {
      const minWidth = '540px';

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

      if (this.transforms.length <= 0) {
        style = {
          ...style,
          marginTop: '1px',
          boxShadow: `${this.appTheme.border} 0px -1px 0px`,
        };
      }

      return style;
    },
  },
  created() {
    // this.transforms = this.getInitTransforms();
  },
  watch: {
  },
  methods: {
    addTransform() {
      this.transforms.push({
        key: helpers.guid(),
        index: this.transforms.length,
      });
    },
    deleteTransformAt(idx) {
      this.transforms.splice(idx, 1);
      // this.handleTransforms();
    },
    updateValues(value) {
      logger.log('updating values');
      if (value.index < this.transforms.length) {
        this.transforms[value.index] = {
          ...this.transforms[value.index],
          ...value,
        };
        // this.handleTransforms();
      }
    },
    updateFilterList() {
      // const transformList = [];
      // this.transforms.forEach((x) => {
      //   transformList.push({
      //     header: x.selectedColumn.columnIndex,
      //     op: x.selectedOperation.text,
      //     join: x.selectedJoinCondition.text,
      //     filterValue: x.filterValue,
      //   });
      // });
      // this.$store.dispatch('modernTables/takeAction', {
      //   id: this.id,
      //   action: 'filter',
      //   context: {
      //     filter: filterList,
      //   },
      // });
    },
    handleTransforms() {
      // this.updateTransformList();
    },
    getInitTransforms() {
      // const res = this.transforms(this.id);
      // logger.log(res);
      // return res;
    },
  },
};
</script>

<style>
.dolphyn-code p {
  margin: 0;
}
</style>
