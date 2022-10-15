<template>
  <div :style="containerStyle">
    <div :style="scrollerStyle">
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
        <component
          :is="getComponent(item, sIndex)"
          v-for="(item, index) in section.items"
          :key="index"
          :item="item"
          :index="index"
          :highlighting="getEffectiveIndex(index, sIndex) === selectedIndex"
          @click="selectItem(index, sIndex)"
        />
      </div>
    </div>
  </div>
</template>
<script>
import UserContextMenuButton from '@/components/Common/Button/UserContextMenuButton.vue';
import SimpleContextMenuButton from '@/components/Common/Button/SimpleContextMenuButton.vue';

export default {
  name: 'MentionList',
  components: {
    UserContextMenuButton,
    SimpleContextMenuButton,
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
    },
    downHandler() {
      this.selectedIndex = (this.selectedIndex + 1) % this.totalItems;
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
        this.command({
          label: this.getLabelBySection(item, sIndex),
          id: this.getIdBySection(item, sIndex),
          sectionTitle: this.items[sIndex].title,
        });
      }
    },
    getComponent(item, sIndex) {
      const section = this.items[sIndex];
      if (section.title === 'Users') return UserContextMenuButton;
      if (section.title === 'Variables') return SimpleContextMenuButton;
      return SimpleContextMenuButton;
    },
    getLabelBySection(item, sIndex) {
      const section = this.items[sIndex];
      if (section.title === 'Users') return this.fullName(item);
      if (section.title === 'Variables') return item.info;
      return '';
    },
    getIdBySection(item, sIndex) {
      const section = this.items[sIndex];
      if (section.title === 'Users') return this.fullName(item);
      if (section.title === 'Variables') return `variable-${item.name}`;
      return '';
    },
    fullName(user) {
      if (user.fname && user.lname) {
        return `${user.fname} ${user.lname}`;
      }

      return user.email;
    },
  },
};
</script>
