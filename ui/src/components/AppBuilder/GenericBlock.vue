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
      <Button
        :leftIcon="{
          icon: grabIcon,
          isSecondary: true,
          iconSize: 12,
        }"
        :title="'my block'"
        :purpose="'primary'"
        :size="'small'"
        :style="{ height: '20px', padding: '0px 4px 0px 0px', borderRadius: 0, gap: '2px',
          cursor: 'move' }"
      />
    </div>

    <!-- <component :is="loadedComponent" v-bind="propsForComponent" /> -->
    <div :style="{ color: appTheme.headingText, fontSize: '1rem' }" >Omkar</div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
// import Grab from '@/components/Common/Grab.vue';
import Button from '@/components/Common/Button/Button.vue';
import grabIcon from '@/assets/icons/icon-grab.svg';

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
      grabIcon,
    };
  },
  components: {
    // Grab,
    Button,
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
        cursor: 'move',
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
