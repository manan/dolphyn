<template>
  <div :style="containerStyle">
    <div :style="scrollerStyle">
      <div :style="sectionStyle">
        <div :style="sectionTitleContainerStyle">
          <div :style="textStyle">Emojis</div>
          <div :style="loadingContainerStyle"></div>
        </div>
        <EmojiButton
          v-for="(item, index) in items"
          :key="index"
          :item="item"
          :highlighting="index === selectedIndex"
          @click="selectItem(index)"
        />
      </div>
    </div>
  </div>
</template>
<script>
import EmojiButton from '@/components/Common/Button/EmojiButton.vue';

export default {
  name: 'EmojiList',
  components: {
    EmojiButton,
  },
  props: {
    items: {
      type: Array,
      required: true,
    },
    command: {
      type: Function,
      required: true,
    },
  },

  data() {
    return {
      selectedIndex: 0,
      defaultContainerStyle: {
        position: 'relative',
        borderRadius: '4px',
        width: '330px',
        minWidth: '180px',
        maxWidth: 'calc(100vw - 24px)',
        height: '100%',
        maxHeight: '40vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      },
      scrollerStyle: {
        flexGrow: '1',
        minHeight: '0',
        overflow: 'hidden auto',
      },
      sectionStyle: {
        padding: '6px 0',
      },
      defaultSectionTitleContainerStyle: {
        display: 'flex',
        padding: '0 14px',
        marginTop: '6px',
        marginBottom: '8px',
        fontSize: '0.75rem',
        fontWeight: '500',
        lineHeight: '1.2',
        userSelect: 'none',
        textTransform: 'uppercase',
      },
      textStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      loadingContainerStyle: {
        marginLeft: 'auto',
      },
      itemStyle: {
        display: 'block',
        width: '100%',
        textAlign: 'left',
        background: 'transparent',
        border: 'none',
        padding: '0.2rem 0.5rem',
        color: 'rgba(255, 255, 255, 0.6)',
      },
    };
  },
  computed: {
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.palette.neutral[0],
        color: this.appTheme.subtitleText,
        boxShadow: this.appTheme.popupBoxShadow,
      };
    },
    sectionTitleContainerStyle() {
      return {
        ...this.defaultSectionTitleContainerStyle,
        color: this.appTheme.subtitleText,
      };
    },
  },
  watch: {
    items() {
      this.selectedIndex = 0;
    },
  },

  methods: {
    onKeyDown({ event }) {
      if (event.key === 'ArrowUp') {
        this.upHandler();
        return true;
      }

      if (event.key === 'ArrowDown') {
        this.downHandler();
        return true;
      }

      if (event.key === 'Enter') {
        this.enterHandler();
        return true;
      }

      // if (event.key === 'Escape') {
      //   // this.$destroy();
      //   return true;
      // }

      return false;
    },
    upHandler() {
      this.selectedIndex = ((this.selectedIndex + this.items.length) - 1) % this.items.length;
    },
    downHandler() {
      this.selectedIndex = (this.selectedIndex + 1) % this.items.length;
    },
    enterHandler() {
      this.selectItem(this.selectedIndex);
    },
    selectItem(index) {
      const item = this.items[index];

      if (item) {
        this.command({ name: item.name });
      }
    },
  },
};
</script>
