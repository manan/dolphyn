<template>
  <div :style="containerStyle">
    <div :style="sectionOneStyle" v-if="basicItems.length > 0">
      <RadioContextMenuButton
        v-for="item in basicItems"
        :key="item"
        :title="item.title"
        :isSelected="item.code === selectedBasicCode"
        @click="selectControl(item.code)"
      />
    </div>
    <div :style="sectionNStyle" v-if="advancedItems.length > 0">
      <RadioContextMenuButton
        v-for="item in advancedItems"
        :key="item"
        :title="item.title"
        :isSelected="item.code === selectedAdvancedCode"
        @click="selectFormat(item.code)"
      />
    </div>
  </div>
</template>

<script>
import * as tableFunctions from '@/helpers/tableFunctions';

import RadioContextMenuButton from '@/components/Common/Button/RadioContextMenuButton.vue';

export default {
  name: 'ColumnFormats',
  props: {
    vProps: Object,
  },
  components: {
    RadioContextMenuButton,
  },
  data() {
    return {
      basicNumbers: [
        {
          title: 'Number (Default)',
          icon: tableFunctions.getIconForDataColumnType('Number'),
          code: 'numberDefault',
        },
        {
          title: 'Number (Commas)',
          icon: tableFunctions.getIconForDataColumnType('Number'),
          code: 'numberWithCommas',
        },
        {
          title: 'Percent (%)',
          icon: tableFunctions.getIconForDataColumnType('Number'),
          code: 'numberWithPercent',
        },
        {
          title: 'USD ($)',
          icon: tableFunctions.getIconForDataColumnType('Number'),
          code: 'numberWithUSD',
        },
        {
          title: 'CAD ($)',
          icon: tableFunctions.getIconForDataColumnType('Number'),
          code: 'numberWithCAD',
        },
        {
          title: 'Euro (€)',
          icon: tableFunctions.getIconForDataColumnType('Number'),
          code: 'numberWithEuro',
        },
      ],
      advancedNumbers: [],
      basicDates: [
        {
          title: 'Date & Time',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'dateAndTime',
        },
        {
          title: 'Date only',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'dateOnly',
        },
        {
          title: 'Time only',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'timeOnly',
        },
      ],
      advancedDateTimes: [
        {
          title: 'Full date & time',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'fullDateAndTime',
        },
        {
          title: 'Year/Month/Date Time',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'yearMonthDateWithSlashAndTime',
        },
        {
          title: 'Relative date & Time',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'relativeDateAndTime',
        },
      ],
      advancedDates: [
        {
          title: 'Full date',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'fullDate',
        },
        {
          title: 'Month/Date/Year',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'monthDateYearWithSlash',
        },
        {
          title: 'Date/Month/Year',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'dateMonthYearWithSlash',
        },
        {
          title: 'Year/Month/Date',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'yearMonthDateWithSlash',
        },
        {
          title: 'Relative',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'relativeDate',
        },
      ],
      advancedTimes: [
        {
          title: '12h',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'time12h',
        },
        {
          title: '24h',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'time24h',
        },
      ],
      selectedBasicCode: null,
      selectedAdvancedCode: null,
      defaultContainerStyle: {
        width: '200px',
        minWidth: '180px',
        position: 'relative',
        overflow: 'hidden auto',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: '1',
        maxWidth: 'calc(100vw - 24px)',
        maxHeight: '80vh',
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
    };
  },
  computed: {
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
    typeValue() {
      return this.vProps.type;
    },
    basicItems() {
      if (this.typeValue === 'Number') return this.basicNumbers;
      return this.basicDates;
    },
    advancedItems() {
      if (this.typeValue === 'Number') return this.advancedNumbers;
      if (this.typeValue !== 'Date') return [];
      if (this.selectedBasicCode === 'timeOnly') return this.advancedTimes;
      if (this.selectedBasicCode === 'dateOnly') return this.advancedDates;
      if (this.selectedBasicCode === 'dateAndTime') return this.advancedDateTimes;
      return this.advancedDates;
    },
  },
  methods: {
    selectControl(code) {
      this.selectedBasicCode = code;
      if (this.typeValue === 'Number') {
        this.emitter.emit('did-select-column-format', { control: this.selectedBasicCode, format: this.selectedBasicCode, closePopup: true });
      }
      if (this.typeValue === 'Date') {
        this.emitter.emit('did-select-column-format', { control: this.selectedBasicCode, format: this.selectedAdvancedCode });
      }
    },
    selectFormat(code) {
      this.selectedAdvancedCode = code;
      this.emitter.emit('did-select-column-format', { control: this.selectedBasicCode, format: this.selectedAdvancedCode, closePopup: true });
    },
  },
  mounted() {
    const { control, format } = this.vProps.formatConfig;
    if (this.typeValue === 'Number') {
      this.selectedBasicCode = format;
    }
    if (this.typeValue === 'Date') {
      this.selectedBasicCode = control;
      this.selectedAdvancedCode = format;
    }
  },
};
</script>
