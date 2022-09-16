<template>
  <div>
    <div :style="containerStyle">
      <input
        :style="inputStyle"
        spellcheck="false"
        ref="pageInput"
        @keyup.enter="handleKeyupEnter"
        v-model="pageVal"
      />
    </div>
  </div>

</template>

<script>
export default {
  name: 'TablePagination',
  components: {
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      pageVal: this.vProps.page,
      defaultContainerStyle: {
        width: '120px',
        height: '100%',
        minWidth: '120px',
        display: 'flex',
        alignItems: 'center',
        fontSize: '0.875rem',
        padding: '4px 8px',
      },
      defaultInputStyle: {
        width: '100%',
        maxWidth: '100%',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        flexGrow: '1',
        fontFamily: 'Inter',
        fontSize: '14px',
        lineHeight: '1.5',
        padding: '4px 10px',
        boxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px inset, rgba(15, 15, 15, 0.1) 0px 1px 1px inset',
        cursor: 'text',
        position: 'relative',
        border: '0',
        outline: '0',
      },
    };
  },
  computed: {
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        color: this.appTheme.headingText,
        background: this.appTheme.mainBackground,
      };
    },
    inputStyle() {
      return {
        ...this.defaultInputStyle,
        color: this.appTheme.headingText,
        background: this.appTheme.inputBackground,
      };
    },
  },
  methods: {
    emitPageVal() {
      this.emitter.emit('did-change-page', {
        id: this.vProps.tableId,
        page: this.pageVal,
      });
    },
    async handleKeyupEnter() {
      this.hidePopup();
    },
  },
  mounted() {
    this.$refs.pageInput.select();
  },
  unmounted() {
    this.emitPageVal();
  },
};
</script>
