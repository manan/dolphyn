<template>
  <div :style="headerContainerStyle">
    <Button
      :leftIcon="{
        icon: backIcon,
        isSecondary: true,
        iconSize: 18,
      }"
      :style="{ height: '28px', borderRadius: '4px', padding: '0 8px 0 2px' }"
      :title="backButtonTitle"
      v-if="hasBackButton"
      @click.stop="$emit('clicked-back-button')"
    />
    <Button
      :leftIcon="{
        icon: closeIcon,
        isSecondary: true,
        iconSize: 18,
      }"
      :style="{ height: '28px', width: '28px' }"
      v-if="hasCloseButton"
      @click.stop="$emit('clicked-close-button')"
    />
  </div>
</template>

<script>
import { mapGetters } from 'vuex';

import * as insertMenu from '@/utilities/insertMenu';

import Button from '@/components/Common/Button/Button.vue';

import backIcon from '@/assets/icons/icon-chevron-left.svg';
import closeIcon from '@/assets/icons/icon-close.svg';

export default {
  name: 'PaneHeader',
  emits: ['clicked-back-button', 'clicked-close-button'],
  components: {
    Button,
  },
  props: {
    hasCloseButton: {
      type: Boolean,
      default: false,
    },
    hasBackButton: {
      type: Boolean,
      default: false,
    },
    backButtonId: {
      type: String,
      default: null,
    },
  },
  data() {
    return {
      backIcon,
      closeIcon,
      backButtonTitle: '',
    };
  },
  computed: {
    backButtonText() {
      if (this.backButtonId == null) return null;
      const res = insertMenu.getObjectById(this.backButtonId)?.title;
      if (res == null) return this.pageObject(this.backButtonId)?.properties?.title;
      return res;
    },
    headerContainerStyle() {
      let justifyContent = 'space-between';
      if (this.hasCloseButton && !this.hasBackButton) {
        justifyContent = 'flex-end';
      }
      return {
        display: 'flex',
        margin: '6px 12px',
        justifyContent,
      };
    },
    ...mapGetters('modernPages', ['pageObject']),
  },
  methods: {
    async getBackButtonText() {
      const row = await this.$store.dispatch('integrations/getObjectById', this.backButtonId);
      return row?.title;
    },
  },
  async mounted() {
    this.backButtonTitle = await this.getBackButtonText();
  },
};
</script>

<style scoped>

</style>
