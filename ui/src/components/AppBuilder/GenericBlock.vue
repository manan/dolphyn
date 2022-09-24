<template>
  <div
    :style="containerStyle"
    ref="target"
    :data-block-id="pageId"
    @dragover="dragOver"
    @mouseover="hovering = true"
    @mouseleave="hovering = false"
  >
    <div
      :style="grabContainerStyle"
      v-if="isActive"
      class="ghost-hide"
    >
      <Grab
        @mousedown.stop="grabMouseDown"
        @click.stop="contextMenu($event)"
        :style="{ height: '20px !important' }"
      />
      <div>my block</div>
    </div>

    <!-- <component :is="loadedComponent" v-bind="propsForComponent" /> -->
    <div :style="{ color: appTheme.headingText, fontSize: '1rem' }" >Omkar</div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
import Grab from '@/components/Common/Grab.vue';

export default {
  setup() {
    return {};
  },
  props: {
    pageId: {
      type: String,
    },
    blockSelected: {
      type: Boolean,
      default: false,
    },
    translateX: {
      type: Number,
      default: 0,
    },
    translateY: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      hovering: false,
    };
  },
  components: {
    Grab,
  },
  computed: {
    containerStyle() {
      const result = {
        width: '100px',
        height: '40px',
        position: 'absolute',
        transform: `translate3d(${this.translateX}px, ${this.translateY}px, 0px)`,
        display: 'flex',
        padding: '8px',
        justifyContent: 'center',
        alignItems: 'center',
      };
      if (this.isActive) {
        result.border = `1px solid ${this.appTheme.primaryColor}`;
      }
      return result;
    },
    grabContainerStyle() {
      return {
        position: 'absolute',
        transform: 'translateY(-100%)',
        display: 'flex',
        gap: '1px',
        background: this.rgbWithOpacity(this.appTheme.primaryColor, this.softOpacity),
        fontSize: '0.5rem',
        color: this.appTheme.headingText,
        top: '0px',
        left: '-1px',
        alignItems: 'center',
        paddingRight: '4px',
      };
    },
    isActive() {
      return this.blockSelected || this.hovering;
    },
  },
  methods: {
    grabMouseDown() {

    },
    contextMenu(event) {

    },
  },
};
</script>

<style lang="scss" scoped>

</style>
