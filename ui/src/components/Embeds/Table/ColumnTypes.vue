<template>
  <div :style="containerStyle">
    <div :style="sectionOneStyle">
      <ContextMenuButton
        v-for="type in basicTypes"
        :key="type"
        :title="type.title"
        :iconPath="type.icon"
        @click="selectType(type.code)"
      />
    </div>
    <div :style="sectionNStyle">
      <ContextMenuButton
        v-for="type in advancedTypes"
        :key="type"
        :title="type.title"
        :iconPath="type.icon"
        @click="selectType(type.code)"
      />
    </div>
  </div>
</template>

<script>
import * as tableFunctions from '@/helpers/tableFunctions';

import ContextMenuButton from '@/components/Common/Button/ContextMenuButton.vue';

export default {
  name: 'ColumnTypes',
  props: {
    vProps: Object,
  },
  components: {
    ContextMenuButton,
  },
  data() {
    return {
      basicTypes: [
        {
          title: 'String',
          icon: tableFunctions.getIconForDataColumnType('String'),
          code: 'String',
        },
        {
          title: 'Number',
          icon: tableFunctions.getIconForDataColumnType('Number'),
          code: 'Number',
        },
        {
          title: 'Date',
          icon: tableFunctions.getIconForDataColumnType('Date'),
          code: 'Date',
        },
        {
          title: 'Boolean',
          icon: tableFunctions.getIconForDataColumnType('Boolean'),
          code: 'Boolean',
        },
      ],
      advancedTypes: [
        {
          title: 'Categorical',
          icon: tableFunctions.getIconForDataColumnType('Categorical'),
          code: 'Categorical',
        },
        {
          title: 'MultiSelect',
          icon: tableFunctions.getIconForDataColumnType('MultiSelect'),
          code: 'MultiSelect',
        },
        {
          title: 'URL',
          icon: tableFunctions.getIconForDataColumnType('URL'),
          code: 'URL',
        },
        {
          title: 'Email',
          icon: tableFunctions.getIconForDataColumnType('Email'),
          code: 'Email',
        },
      ],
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
  },
  methods: {
    selectType(code) {
      this.emitter.emit('did-select-column-type', code);
    },
  },
};
</script>
