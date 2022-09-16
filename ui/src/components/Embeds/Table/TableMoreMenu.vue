<template>
  <div :style="containerStyle">
    <div :style="scrollerStyle">
      <div :style="sectionOneStyle" v-if="canStyle && !showEmptyTable">
        <div :style="sectionTitleStyle">Rows per page</div>
        <Input
          v-model="rowsPerPage"
          @keyup.enter.stop="exit()"
          :style="inputStyle"
          :focused="true"
          ref="rowsPerPage"
        />
      </div>
      <!-- <div :style="sectionNStyle" v-if="canStyle && !showEmptyTable">
        <ContextMenuToggleButton
          title="Wrap cells"
          :isOn="wrapCells(vProps.id)"
          @click.stop="toggleWrapCells"
        />
      </div> -->
      <!-- <div :style="sectionNStyle" v-if="canStyle && !showEmptyTable">
        <ContextMenuToggleButton
          title="Column stats"
          :isOn="showColumnInfoCombined"
          @click.stop="toggleColumnInfo()"
        />
      </div> -->
      <!-- <div :style="sectionNStyle" v-if="canStyle && !showEmptyTable">
        <ContextMenuToggleButton
          title="Presentation mode"
          :isOn="showInPresentationMode"
          @click.stop="toggleVisibilityInPresentationMode()"
        />
      </div> -->
      <div :style="sectionOneOrNStyle">
        <ContextMenuButton
          title="Delete"
          :iconPath="trashIcon"
          @click="setOutputCommand('delete')"
          v-if="canDelete"
        />
        <ContextMenuButton
          title="Duplicate"
          :iconPath="duplicateIcon"
          @click="setOutputCommand('duplicate')"
          v-if="canDelete"
        />
        <!-- <ContextMenuButton
          title="Copy link"
          :iconPath="copyLinkIcon"
          @click="copyLink"
          v-if="!showEmptyTable"
        /> -->
        <ContextMenuButton
          title="Download data"
          :iconPath="downloadIcon"
          @click="downloadDataFile"
          v-if="!showEmptyTable"
        />
        <!-- <ContextMenuButton
          title="Open as page"
          :iconPath="imgSrcPath('icon-expand-black')"
          v-if="!vProps.isDisplayOnly && !vProps.asPage
            && !showEmptyTable && permissions?.outputs?.edit"
          @click="openAsPage()"
        /> -->
        <ContextMenuButton
          title="Reset current view"
          :iconPath="eraseIcon"
          @click="resetView()"
          v-if="!vProps.isDisplayOnly && canEdit && !showEmptyTable"
        />
        <ContextMenuButton
          title="Reset table"
          :iconPath="resetIcon"
          @click="resetTable()"
          v-if="!vProps.isDisplayOnly && canEdit && !showEmptyTable"
        />
      </div>
      <div
        :style="sectionNStyle"
        v-if="!vProps.isDisplayOnly && canEdit && !showEmptyTable"
      >
        <ContextMenuButton
          title="Columns"
          :iconPath="listIcon"
          v-if="canEdit"
          @click="emitAction('columnsButton')"
        />
        <!-- <ContextMenuButton
          title="Transform"
          :iconPath="imgSrcPath('icon-transform')"
          v-if="canEdit"
        /> -->
        <ContextMenuButton
          title="Group"
          :iconPath="groupIcon"
          v-if="showGroupButton && canEdit"
          @click="emitAction('groupByButton')"
        />
        <ContextMenuButton
          title="Filter"
          :iconPath="filterIcon"
          v-if="canEdit"
          @click="emitAction('filterButton')"
        />
        <ContextMenuButton
          title="Sort"
          :iconPath="sortIcon"
          v-if="canEdit"
          @click="emitAction('sortButton')"
        />
      </div>
      <div :style="sectionNStyle" v-if="!vProps.isDisplayOnly">
        <div :style="metaStyle">
          <div :style="metaContainerStyle">
            <div :style="metaTextStyle">Last edited by {{ fullName }} </div>
          </div>
        </div>
      </div>
      <HelpContextMenuButton
        title="Learn about dataframes"
        :href="docs.table.intro"
        :style="helpButtonStyle"
      />
    </div>
  </div>
</template>

<script>
/* eslint-disable no-restricted-globals */
/* eslint-disable prefer-destructuring */

import { mapGetters } from 'vuex';
import * as logger from '@/utilities/logger';
import * as helpers from '@/helpers/commonFunctions';
import Input from '@/components/Common/Input.vue';
import ContextMenuButton from '@/components/Common/Button/ContextMenuButton.vue';
// import ContextMenuToggleButton from '@/components/Common/Button/ContextMenuToggleButton.vue';
import HelpContextMenuButton from '@/components/Help/HelpContextMenuButton.vue';
import * as importAPI from '@/apis/import';

import trashIcon from '@/assets/icons/icon-trash.svg';
import copyLinkIcon from '@/assets/icons/icon-url.svg';
import duplicateIcon from '@/assets/icons/icon-copy.svg';
import downloadIcon from '@/assets/icons/icon-download.svg';
import resetIcon from '@/assets/icons/icon-rotate-ccw.svg';
import homeIcon from '@/assets/icons/icon-home.svg';
import listIcon from '@/assets/icons/icon-type-list.svg';
import filterIcon from '@/assets/icons/icon-filter.svg';
import sortIcon from '@/assets/icons/icon-sort.svg';
import eraseIcon from '@/assets/icons/icon-erase.svg';
import groupIcon from '@/assets/icons/icon-group.svg';

import * as tableActions from '@/logic/tableHelpers/tableActions';

export default {
  name: 'TableMoreMenu',
  inject: ['global'],
  components: {
    ContextMenuButton,
    // ContextMenuToggleButton,
    Input,
    HelpContextMenuButton,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      // wrapCells: false,
      rowsPerPage: '25',
      containerStyle: {
        display: 'flex',
        flexDirection: 'column',
        width: '220px',
        minWidth: '180px',
        height: '100%',
        maxHeight: '70vh',
      },
      scrollerStyle: {
        flexGrow: '1',
        minHeight: '0',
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
      metaStyle: {
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.2',
        width: '100%',
        userSelect: 'none',
        minHeight: '28px',
      },
      metaContainerStyle: {
        margin: '0 14px',
        flex: '1 1 auto',
      },
      defaultMetaTextStyle: {
        fontSize: '0.75rem',
        lineHeight: '1.5',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      inputStyle: {
        width: 'auto',
        margin: '0 14px',
        marginBottom: '8px',
      },
      trashIcon,
      copyLinkIcon,
      duplicateIcon,
      downloadIcon,
      resetIcon,
      listIcon,
      filterIcon,
      sortIcon,
      eraseIcon,
      groupIcon,
      homeIcon,
    };
  },
  computed: {
    isTableFromQuery() {
      return !helpers.isObjectNullOrEmpty(this.queryBehindTable(this.id));
    },
    isTableDFNameInMemory() {
      return this.varDataFrameList.map((x) => x.name).includes(this.dfName(this.id));
    },
    canStyle() {
      return this.permissions.outputs.style && !this.hasRunId;
    },
    canEdit() {
      return this.permissions.outputs.edit && !this.hasRunId;
    },
    canDelete() {
      return this.permissions.outputs.delete && !this.hasRunId;
    },
    hasRunId() {
      return this.vProps.runId != null;
    },
    showEmptyTable() {
      return this.vProps.showEmptyTable;
    },
    id() {
      return this.vProps.id;
    },
    showGroupButton() {
      return this.isGroupView;
    },
    isGroupView() {
      return this.viewType(this.id) === 'group';
    },
    rowsPerPageFromVuex() {
      return this.rowsPerPageGetter(this.id);
    },
    sectionNStyle() {
      return {
        ...this.sectionOneStyle,
        boxShadow: `${this.appTheme.border} 0px -1px 0px`,
        marginTop: '1px',
      };
    },
    sectionTitleStyle() {
      return {
        ...this.defaultSectionTitleStyle,
        color: this.appTheme.subtitleText,
      };
    },
    metaTextStyle() {
      return {
        ...this.defaultMetaTextStyle,
        color: this.appTheme.subtitleText,
      };
    },
    helpButtonStyle() {
      return {
        boxShadow: `${this.appTheme.border} 0px -1px 0px`,
        marginTop: '1px',
      };
    },
    sectionOneOrNStyle() {
      if (this.canStyle) return this.sectionNStyle;
      return this.sectionOneStyle;
    },
    fullName() {
      if (helpers.isObjectNullOrEmpty(this.userData)) {
        return 'Unknown';
      }
      return `${this.userData.fname} ${this.userData.lname}`;
    },
    manualShowColumnInfo() {
      return this.showColumnInfo(this.id);
    },
    dataPulledForColumnInfo() {
      return this.dataPullCompleteForColumnInfo(this.id);
    },
    showColumnInfoCombined() {
      return this.dataPulledForColumnInfo && this.manualShowColumnInfo;
    },
    ...mapGetters('user', ['userData']),
    ...mapGetters('codeEnv', ['varDataFrameList', 'varList']),
    ...mapGetters('modernPages', ['currPageId']),
    ...mapGetters('modernTables', ['rawString', 'dfName']),
    ...mapGetters('modernTables', ['wrapCells', 'showColumnInfo', 'dataPullCompleteForColumnInfo', 'queryBehindTable']),
    ...mapGetters('modernTables', {
      rowsPerPageGetter: 'rowsPerPage',
    }),
    showInPresentationMode() {
      return this.outputs(this.id)?.showInPresentationMode ?? true;
    },
    ...mapGetters('modernTables', ['viewType']),
    ...mapGetters('modernPages', ['outputs', 'pageObject']),
    ...mapGetters('user', ['userData']),
  },
  watch: {
    rowsPerPage(newVal) {
      if (newVal === '') return;
      if (isNaN(parseInt(newVal, 10))) return;
      if (parseInt(newVal, 10) <= 0) return;
      this.$store.dispatch('modernTables/setPropertyForView', {
        id: this.vProps.id,
        name: 'rowsPerPage',
        value: parseInt(newVal, 10),
      });
    },
  },
  methods: {
    copyLink() {
      this.hidePopup();
      const pageId = this.vProps.id.replace(/-/g, '');
      const url = `${window.location.origin}/${pageId}`;
      navigator.clipboard.writeText(url).then(() => {
        logger.log('Async: Copying to clipboard was successful!');
      }, () => {
        logger.log('Async: Could not copy text: ');
      });
    },
    async downloadDataFile() {
      if (!this.isTableDFNameInMemory) {
        this.showNotification({
          text: 'Table dataframe not available in memory',
          hangTime: 3000,
        });
        this.hidePopup();
        return;
      }

      this.emitter.emit('save-table-as-csv', { id: this.id });
      this.showNotification({
        text: 'Saving table',
        hangTime: 3000,
      });
      await helpers.sleep(1000);
      const fileObj = {
        fileName: `${this.dfName(this.id)}.csv`,
        filePath: `/home/jovyan/.dolphyn/${this.dfName(this.id)}.csv`,
        mimeType: 'text/csv',
      };
      this.showNotification({
        text: 'Downloading table, will take a few seconds',
        hangTime: 3000,
      });

      const userData = this.userData;
      if (helpers.isObjectNullOrEmpty(userData)) {
        userData.userId = this.pageObject(this.id)?.ownerId;
        userData.orgId = this.pageObject(this.id)?.orgId;
      }

      const data = await importAPI.downloadFileFromPod(fileObj, userData);
      if (data == null) return;
      helpers.download(`${this.dfName(this.id)}.csv`, data, 'csv');
    },
    resetView() {
      tableActions.takeTableAction(this, 'resetView', null);
      this.hidePopup();
    },
    resetTable() {
      tableActions.takeTableAction(this, 'resetTable', null);
      this.hidePopup();
    },
    toggleWrapCells() {
      tableActions.takeTableAction(this, 'toggleWrapCells', null);
    },
    toggleColumnInfo() {
      tableActions.takeTableAction(this, 'toggleColumnInfo', null);
    },
    setOutputCommand(command) {
      this.hidePopup();
      this.global.setOutputCommand({
        command,
        id: this.id,
      });
    },
    openAsPage() {
      this.hidePopup();
      this.emitter.emit('open-as-page', { id: this.id });
    },
    emitAction(buttonName) {
      this.emitter.emit('did-click-table-action', { id: this.id, buttonName });
      this.hidePopup();
    },
    exit() {
      this.hidePopup();
    },
    toggleVisibilityInPresentationMode() {
      this.$store.dispatch('modernPages/updateOutputs', {
        pageId: this.id,
        outputs: {
          ...this.outputs(this.id),
          showInPresentationMode: !this.showInPresentationMode,
        },
      });
      if (!this.showInPresentationMode) {
        this.hidePopup();
      }
    },
  },
  mounted() {
    this.rowsPerPage = this.rowsPerPageFromVuex.toString();
  },
  beforeUnmount() {
    this.$store.dispatch('modernTables/saveTableStateInDB', { id: this.id });
  },
};
</script>

<style scoped>
</style>
