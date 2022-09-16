<template>
  <div :style="containerStyle" @mouseover="allHoveringOff()">
    <div :style="sectionZeroStyle">
      <div :style="inputContainerstyle">
        <Input
          :focused="true"
          :selected="true"
          v-model="columnName"
          @keyup.enter.stop="exit()"
        />
      </div>
    </div>
    <div
      :style="sectionOneStyle"
      @mouseover.stop="setActiveSecondaryMenu(typesMenu.name)"
      v-if="showColumnType"
    >
      <div :style="sectionTitleStyle">Column Type</div>
      <SecondaryMenuButton
        :title="vProps.title"
        :iconPath="vProps.icon"
        :menu="typesMenu"
        :triggerShowMenu="activeSecondaryMenu"
      />
    </div>
    <div
      :style="sectionNStyle"
      @mouseover.stop="setActiveSecondaryMenu(formatMenu.name)"
      v-if="canFormatColumn"
    >
      <SecondaryMenuButton
        title="Format"
        :iconPath="formatIcon"
        :menu="formatMenu"
        :triggerShowMenu="activeSecondaryMenu"
      />
    </div>
    <div
      :style="sectionNStyle"
      @mouseover.stop="setActiveSecondaryMenu(colorMenu.name)"
      v-if="showHeatmap"
    >
      <SecondaryMenuButton
        title="Fill color"
        :iconPath="paletteIcon"
        :menu="colorMenu"
        :triggerShowMenu="activeSecondaryMenu"
      />
    </div>
    <div :style="sectionNStyle">
      <!-- <ContextMenuButton
        title="Transform"
        :iconPath="transformIcon"
        @click.stop="transformColumn()"
        v-if="showTransform"
      /> -->
      <ContextMenuButton
        title="Sort ascending"
        :iconPath="sortAscIcon"
        @click.stop="sortColumn(true)"
      />
      <ContextMenuButton
        title="Sort descending"
        :iconPath="sortDescIcon"
        @click.stop="sortColumn(false)"
      />
      <ContextMenuButton
        title="Add filter"
        :iconPath="filterIcon"
        @click.stop="filterColumn()"
      />
    </div>
    <div :style="sectionNStyle" v-if="vProps.showRunButton">
      <ContextMenuButton
        title="Run all rows"
        :iconPath="runIcon"
        @click.stop="runOverAllRows()"
        v-if="vProps.showRunButton"
      />
      <!-- <ContextMenuButton
        title="Run empty rows"
        :iconPath="runIcon"
        :vProps="{ fill: appTheme.primaryColor, stroke: appTheme.primaryColor }"
        @click.stop="runOverEmptyRows()"
        v-if="vProps.showRunButton"
      /> -->
    </div>
    <div :style="sectionNStyle">
      <ContextMenuButton
        title="Split & Explode"
        :iconPath="enrichIcon"
        @click.stop="splitAndExplode()"
        v-if="!vProps.isComposite && vProps.hasCommaSeparatedValues"
      />
      <ContextMenuButton
        title="Hide"
        :iconPath="hideIcon"
        @click.stop="hideColumn()"
      />
      <ContextMenuButton
        title="Delete"
        :iconPath="trashIcon"
        @click.stop="deleteColumn()"
      />
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */
import { mapGetters } from 'vuex';
import { isEqual } from 'lodash';

import * as helpers from '@/helpers/commonFunctions';

import Input from '@/components/Common/Input.vue';
import ContextMenuButton from '@/components/Common/Button/ContextMenuButton.vue';
import SecondaryMenuButton from '@/components/Common/Button/SecondaryMenuButton.vue';

import transformIcon from '@/assets/icons/icon-sigma.svg';
import filterIcon from '@/assets/icons/icon-filter.svg';
import sortAscIcon from '@/assets/icons/icon-sort-asc.svg';
import sortDescIcon from '@/assets/icons/icon-sort-desc.svg';
import hideIcon from '@/assets/icons/icon-hide.svg';
import paletteIcon from '@/assets/icons/icon-palette.svg';
import trashIcon from '@/assets/icons/icon-trash.svg';
import enrichIcon from '@/assets/icons/icon-enrich.svg';
import runIcon from '@/assets/icons/icon-play.svg';
import formatIcon from '@/assets/icons/icon-format.svg';

export default {
  name: 'ColumnMenu',
  props: {
    vProps: Object,
  },
  components: {
    Input,
    ContextMenuButton,
    SecondaryMenuButton,
  },
  data() {
    return {
      showColumnType: true,
      activeSecondaryMenu: '',
      typesMenu: {
        name: 'ColumnTypes',
        props: {},
      },
      colorMenu: {
        name: 'ColumnColors',
        props: {
          colorConfig: {},
        },
      },
      formatMenuDefault: {
        name: 'ColumnFormats',
        props: {
          formatConfig: {},
        },
      },
      defaultContainerStyle: {
        width: '240px',
        minWidth: '180px',
        position: 'relative',
        overflow: 'hidden auto',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: '1',
        maxWidth: 'calc(100vw - 24px)',
        height: '100%',
        maxHeight: '80vh',
      },
      sectionZeroStyle: {
        padding: '6px 0',
        marginTop: '8px',
      },
      sectionOneStyle: {
        padding: '6px 0',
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
      columnName: '',
      transformIcon,
      filterIcon,
      sortAscIcon,
      sortDescIcon,
      hideIcon,
      paletteIcon,
      trashIcon,
      enrichIcon,
      runIcon,
      formatIcon,
    };
  },
  computed: {
    showTransform() {
      return !this.vProps.isGroupView;
    },
    // tableId
    id() {
      return this.vProps.id;
    },
    formatMenu() {
      return {
        ...this.formatMenuDefault,
        props: {
          // ...this.formatMenu?.props,
          type: this.vProps.type,
        },
      };
    },
    showHeatmap() {
      return this.vProps.type === 'Number';
    },
    canFormatColumn() {
      // console.log(this.vProps.type);
      return this.vProps.type === 'Number'
      || this.vProps.type === 'Date';
    },
    ...mapGetters('modernTables', ['headerList']),
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.popupBackground,
      };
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
  },
  methods: {
    setActiveSecondaryMenu(menu) {
      this.activeSecondaryMenu = menu;
    },
    allHoveringOff() {
      this.activeSecondaryMenu = '';
    },
    constructEventObject(action, value = null) {
      return {
        index: this.vProps.index,
        id: this.vProps.id,
        action,
        value,
        anchor: this.vProps.anchor,
      };
    },
    handleChangeColumnType(type) {
      this.hideSecondaryPopup();
      if (type !== this.vProps.type) {
        this.emitter.emit('did-take-column-action', this.constructEventObject('changeColumnType', type));
      }
      this.exit();
    },
    handleChangeColumnColor(colorId) {
      this.hideSecondaryPopup();
      if (colorId !== this.vProps.colorConfig.colorId) {
        this.emitter.emit('did-take-column-action', this.constructEventObject('changeColumnColor', {
          colorId,
        }));
      }
      this.exit();
    },
    handleHeatmapSetting(isHeatmap) {
      if (isHeatmap !== this.vProps.colorConfig.isHeatmap) {
        this.emitter.emit('did-take-column-action', this.constructEventObject('changeColumnColor', {
          isHeatmap,
        }));
      }
    },
    deleteColumn() {
      this.emitter.emit('did-take-column-action', this.constructEventObject('deleteColumn'));
      this.exit();
    },
    transformColumn() {
      // console.log(this.vProps.anchor);
      this.emitter.emit('did-take-column-action', this.constructEventObject('transformColumn'));
    },
    filterColumn() {
      this.emitter.emit('did-take-column-action', this.constructEventObject('filterColumn'));
      this.exit();
    },
    sortColumn(ascending) {
      let action = 'sortColumnDescending';
      if (ascending) {
        action = 'sortColumnAscending';
      }
      this.emitter.emit('did-take-column-action', this.constructEventObject(action));
      this.exit();
    },
    hideColumn() {
      this.emitter.emit('did-take-column-action', this.constructEventObject('hideColumn'));
      this.exit();
    },
    splitAndExplode() {
      this.emitter.emit('did-take-column-action', this.constructEventObject('splitColumn'));
      this.emitter.emit('did-take-column-action', this.constructEventObject('explodeColumn'));
      this.exit();
    },
    runOverEmptyRows() {
      this.emitter.emit('did-take-column-action', this.constructEventObject('runOverEmptyRows'));
      this.exit();
    },
    runOverAllRows() {
      this.emitter.emit('did-take-column-action', this.constructEventObject('runOverAllRows'));
      this.exit();
    },
    exit() {
      if (this.columnName !== '' && this.columnName !== this.vProps.name) {
        // going to make sure proposed column name in unique
        let proposedName = helpers.urlify(this.columnName);
        // increments naes by _1, _2 etc till we get a unique name
        const existingNames = this.headerList(this.id);
        proposedName = helpers.getNewNameIfDuplicate(proposedName, existingNames);
        this.emitter.emit('did-take-column-action', this.constructEventObject('changeColumnName', proposedName));
      }
      this.hidePopup();
    },
    handleChangeColumnFormat(formatConfig) {
      if (formatConfig.closePopup) {
        this.hideSecondaryPopup();
      }
      const { control, format } = formatConfig;
      if (!isEqual(this.vProps.formatConfig, { control, format })) {
        this.emitter.emit('did-take-column-action', this.constructEventObject('changeColumnFormat', { control, format }));
      }
      if (formatConfig.closePopup) {
        this.exit();
      }
    },
  },
  mounted() {
    this.columnName = this.vProps.name;
    this.emitter.on('did-select-column-type', this.handleChangeColumnType);
    this.emitter.on('did-select-column-format', this.handleChangeColumnFormat);
    this.emitter.on('did-select-column-color', this.handleChangeColumnColor);
    this.emitter.on('did-change-column-heatmap-setting', this.handleHeatmapSetting);
    this.colorMenu.props = {
      colorConfig: this.vProps.colorConfig,
    };
    this.formatMenu.props.formatConfig = this.vProps.formatConfig ?? {};
  },
  unmounted() {
    this.emitter.off('did-select-column-type', this.handleChangeColumnType);
    this.emitter.off('did-select-column-format', this.handleChangeColumnFormat);
    this.emitter.off('did-select-column-color', this.handleChangeColumnColor);
    this.emitter.off('did-change-column-heatmap-setting', this.handleHeatmapSetting);
  },
};
</script>
