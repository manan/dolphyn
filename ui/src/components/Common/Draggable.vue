<template>
  <div
    ref="parent"
    :style="containerStyle"
    @mousemove="mouseMove($event)"
  >
    <div
      v-for="(item, index) in items"
      :key="keyForItem(item)"
      :style="wrapperStyle(index)"
      @mousedown="dragStart($event, index)"
      @mouseup="dragEnd()"
    >
      <slot
        name="items"
        :item="item"
        :index="index"
        :dragging="dragging"
      />
    </div>
  </div>
</template>
<script>
export default {
  name: 'Draggable',
  emits: ['update:modelValue'],
  props: {
    modelValue: Array,
    xOnly: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      newIndexList: [],
      startY: -1,
      startX: -1,
      clientY: -1,
      clientX: -1,
      currY: -1,
      currX: -1,
      draggedItemIndex: -1,
      draggedEl: null,
      defaultContainerStyle: {
        margin: '0px',
        width: '100%',
      },
    };
  },
  computed: {
    items: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit('update:modelValue', value);
      },
    },
    startPos: {
      get() {
        if (this.xOnly) return this.startX;
        return this.startY;
      },
      set(value) {
        if (this.xOnly) this.startX = value;
        else this.startY = value;
      },
    },
    currPos: {
      get() {
        if (this.xOnly) return this.currX;
        return this.currY;
      },
      set(value) {
        if (this.xOnly) this.currX = value;
        else this.currY = value;
      },
    },
    clientPos: {
      get() {
        if (this.xOnly) return this.clientX;
        return this.clientY;
      },
      set(value) {
        if (this.xOnly) this.clientX = value;
        else this.clientY = value;
      },
    },
    dragging() {
      if (this.startPos >= 0
        && this.clientPos >= 0
        && this.startPos !== this.clientPos) return true;
      return false;
    },
    containerStyle() {
      if (!this.dragging || this.disabled) {
        if (!this.xOnly) {
          return this.defaultContainerStyle;
        }

        return {
          ...this.defaultContainerStyle,
          display: 'inline-flex',
        };
      }

      const rect = this.$refs.parent.getBoundingClientRect();
      const width = `${rect.width}px`;
      const height = `${rect.height}px`;

      return {
        ...this.defaultContainerStyle,
        position: 'relative',
        zIndex: '1',
        width,
        height,
      };
    },
  },
  methods: {
    keyForItem(item) {
      return item.key ?? item;
    },
    dragStart(event, index) {
      // console.log('starting drag');
      if (this.xOnly) this.startPos = event.clientX;
      else this.startPos = event.clientY;

      this.draggedItemIndex = index;
      this.draggedEl = event.currentTarget;
    },
    dragEnd() {
      // console.log('ending drag');
      this.startPos = -1;
      this.clientPos = -1;
      this.currPos = -1;
      this.draggedItemIndex = -1;
      this.draggedEl = null;
      // updating items
      const newIndexListCopy = JSON.parse(JSON.stringify(this.newIndexList));
      this.items = [...(newIndexListCopy.map((newIdx) => this.items[newIdx]))];
      this.newIndexList = this.modelValue.map((_, idx) => idx);
    },
    setClientPos(event) {
      if (this.xOnly) {
        this.clientPos = event.clientX;
        return;
      }
      this.clientPos = event.clientY;
    },
    mouseMove(event) {
      if (this.draggedEl == null) return;
      // console.log('mouse moved');
      // check if mouse had moved too far up or too far down - if yes, just return immediately
      const rect = this.draggedEl.getBoundingClientRect();
      let measurement = rect.height;
      if (this.xOnly) {
        measurement = rect.width;
      }

      measurement = parseInt(measurement, 10);
      const coordinate = measurement * this.draggedItemIndex;

      // if clientPos is not set - set it first - before we add any logic
      if (this.clientPos === -1) {
        this.setClientPos(event);
      }

      let delta = this.clientPos - this.startPos;
      delta = parseFloat(delta, 10);

      const maxCoord = measurement * (this.items.length - 1);
      if (coordinate + delta < 0 || coordinate + delta > maxCoord) return;

      // Lastly, set client position
      this.setClientPos(event);
    },
    getIndexInNewList(value) {
      return this.newIndexList.indexOf(value);
    },
    updateIndexList(valueOfDragged, up = true) {
      const currIndex = this.getIndexInNewList(valueOfDragged);
      if (up) {
        if (currIndex === 0) return;
        const temp = this.newIndexList[currIndex - 1];
        this.newIndexList[currIndex - 1] = valueOfDragged;
        this.newIndexList[currIndex] = temp;
        return;
      }
      if (currIndex === this.newIndexList.length - 1) return;
      const temp = this.newIndexList[currIndex + 1];
      this.newIndexList[currIndex + 1] = valueOfDragged;
      this.newIndexList[currIndex] = temp;
    },
    wrapperStyle(index) {
      if (!this.dragging || this.disabled) {
        if (!this.xOnly) return {};
        return {
          display: 'flex',
          position: 'relative',
        };
      }

      const rect = this.draggedEl.getBoundingClientRect();
      const width = `${rect.width}px`;
      const height = `${rect.height}px`;

      let measurement = rect.height;
      if (this.xOnly) measurement = rect.width;

      let coord = measurement * index;
      // updating the temp y value of all indexes that are not being dragged
      if (this.draggedItemIndex !== index) {
        coord = measurement * this.getIndexInNewList(index);
      }

      // Style the dragged element
      if (this.draggedItemIndex === index) {
        const delta = this.clientPos - this.startPos;
        this.currPos = coord + delta;

        const style = {
          position: 'absolute',
          display: 'flex',
          zIndex: '1',
          left: '0px',
          top: `${this.currPos}px`,
          width,
          height,
        };

        if (this.xOnly) {
          style.top = '0px';
          style.left = `${this.currPos}px`;
        }

        return style;
      }

      // Style the other list elements
      const draggedItemStart = this.currPos;
      const draggedItemEnd = this.currPos + measurement;

      const itemMidpoint = coord + (measurement / 2);
      const itemEnd = coord + measurement;

      if (draggedItemEnd > itemMidpoint && draggedItemEnd < itemEnd) {
        coord -= measurement;
        // update newIndexList to reflect the new positions
        this.updateIndexList(this.draggedItemIndex, false);
      } else if (draggedItemStart < itemMidpoint && draggedItemStart > coord) {
        coord += measurement;
        // update newIndexList to reflect the new positions
        this.updateIndexList(this.draggedItemIndex, true);
      }

      const style = {
        position: 'absolute',
        display: 'flex',
        transform: `translateY(${coord}px)`,
        width,
        height,
      };

      if (this.xOnly) {
        style.transform = `translateX(${coord}px)`;
      }

      return style;
    },
    listenForMouseUp() {
      if (this.dragging) {
        this.dragEnd();
      }
    },
  },
  created() {
  },
  mounted() {
    this.newIndexList = this.modelValue.map((_, idx) => idx);
    window.addEventListener('mouseup', this.listenForMouseUp);
  },
  beforeUnmount() {
    window.removeEventListener('mouseup', this.listenForMouseUp);
  },
};
</script>
<style scoped>
.swap-list-move {
  transition: all 0.8s ease;
}
</style>
