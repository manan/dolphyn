<template>
  <div :style="containerStyle">
    <div :style="scrollerStyle" ref="scroller">
      <div v-if="items.length === 0" :style="sectionStyle">
        <div :style="sectionTitleContainerStyle">
          <div :style="textStyle">No results</div>
        </div>
      </div>
      <div
        :style="sectionStyle"
        :key="sIndex"
        v-for="(section, sIndex) in items"
      >
        <div :style="sectionTitleContainerStyle">
          <div :style="textStyle">{{section.title}}</div>
        </div>
        <CommandButton
          v-for="(command, cIndex) in section?.items ?? []"
          @click="selectItem(cIndex, sIndex)"
          :key="command"
          :command="command"
          :highlighted="getEffectiveIndex(cIndex, sIndex) === selectedIndex"
          :sectionTitle="section.title"
          :sIndex="sIndex"
          :cIndex="cIndex"
          :ref="setItemRef"
        />
      </div>
    </div>
  </div>
</template>

<script>
import CommandButton from '@/components/Common/Button/CommandButton.vue';

export default {
  name: 'CommandsList',
  inject: ['global'],
  components: {
    CommandButton,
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
      itemRefs: [],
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
    totalItems() {
      return this.sumArray(this.items.map((s) => s.items.length));
    },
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
      this.selectedIndex = ((this.selectedIndex + this.totalItems) - 1) % this.totalItems;
      this.scrollList(this.selectedIndex);
    },
    downHandler() {
      this.selectedIndex = (this.selectedIndex + 1) % this.totalItems;
      this.scrollList(this.selectedIndex);
    },
    sumArray(arr) {
      return arr.reduce((partialSum, a) => partialSum + a, 0);
    },
    getEffectiveIndex(index, sIndex) {
      const sectionsBefore = this.items.slice(0, sIndex);
      const itemsBefore = this.sumArray(sectionsBefore.map((s) => s.items.length));
      return itemsBefore + index;
    },
    getIndexAndSectionIndex() {
      let sectionIndex = 0;
      let itemIndex = 0;
      let idx = 0;
      while (idx < this.selectedIndex && sectionIndex <= this.items.length - 1) {
        if (itemIndex === this.items[sectionIndex].items.length - 1) {
          itemIndex = 0;
          sectionIndex += 1;
          idx += 1;
        } else {
          itemIndex += 1;
          idx += 1;
        }
      }

      return [itemIndex, sectionIndex];
    },
    enterHandler() {
      const [idx, sIdx] = this.getIndexAndSectionIndex();
      this.selectItem(idx, sIdx);
    },
    selectItem(index, sIndex) {
      const section = this.items[sIndex];
      const item = section.items[index];

      if (item) {
        // this.global.setCommand(item.eventName);
        this.command(item);
        this.emitter.emit('slash-command', { command: item.eventName, fromId: item.fromId, isFromIdEmpty: item?.editor?.isEmpty ?? false });
        // console.log(item);
        // console.log(this.command);
        // console.log(item.command);
      }
    },
    checkInView(container, element, partial) {
      if (container == null) return false;
      if (element == null) return false;
      const cTop = container.scrollTop;
      const cBottom = cTop + container.clientHeight;

      const eTop = element.offsetTop;
      const eBottom = eTop + element.clientHeight;

      const isTotal = (eTop >= cTop && eBottom <= cBottom);
      const isPartial = partial && (
        (eTop < cTop && eBottom > cTop)
        || (eBottom > cBottom && eTop < cBottom)
      );

      return (isTotal || isPartial);
    },
    scrollList(idx) {
      const highlightedItem = this.itemRefs[idx];
      if (highlightedItem == null) {
        return;
      }

      if (!this.checkInView(this.$refs.scroller, highlightedItem.$el, false)) {
        highlightedItem.$el.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth',
        });
      }
    },
    setItemRef(el) {
      this.itemRefs.push(el);
    },
  },
  beforeUpdate() {
    this.itemRefs = [];
  },
  created() {
  },
  mounted() {
  },
};
</script>
