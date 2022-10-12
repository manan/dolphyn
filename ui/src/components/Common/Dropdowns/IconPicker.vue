<!-- eslint-disable max-len -->
<template>
  <div :style="containerStyle">
    <div :style="{ width: '100%', height: '40px', paddingLeft: appTheme.spacing.s2, paddingRight: appTheme.spacing.s2, display: 'flex', justifyContent: 'flex-start', alignItems: 'center', borderBottom: `1px solid ${appTheme.palette.neutral[100]}` }">
      <Button title="Icons" />
    </div>
    <div :style="{ padding: appTheme.spacing.s4, position: 'relative', height: '64px', width: '100%' }">
      <Input
        :focused="true"
        @keydown.up.prevent
        :placeholder="'Search for an icon'"
        v-model="query"
        :style="{ height: '100%', width: '100%' }"
      />
    </div>
    <div :style="{ display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: 'flex-start', alignItems: 'center', padding: `0 ${appTheme.spacing.s4} ${appTheme.spacing.s4} ${appTheme.spacing.s4}`, height: '168px', width: '100%', overflow: 'hidden auto' }">
      <div
        v-for="iconRow, idx in iconRows"
        :key="idx"
        :style="{ display: 'flex', gap: appTheme.spacing.s2, justifyContent: 'flex-start', alignItems: 'center' }"
      >
        <StackedButton
          v-for="icon in iconRow"
          :key="icon?.id"
          :style="{ height: '32px', width: '32px' }"
          @click="$emit('selected-item-id', icon.id)"
        >
          <template v-slot:top>
            <Icon :src="icon.value" :isFromLibrary="true" :vProps="{ height: 20, width: 20 }" />
          </template>
        </StackedButton>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
import { ref } from 'vue';
import StackedButton from '@/components/Common/Button/StackedButton.vue';
import Button from '@/components/Common/Button/Button.vue';
import Input from '@/components/Common/Input.vue';
import Icon from '@/components/Common/Icon.vue';

export default {
  setup() {
    const query = ref('');
    return { query };
  },
  components: {
    StackedButton,
    Button,
    Input,
    Icon,
  },
  emits: ['selected-item-id'],
  inject: ['blockConfig'],
  props: {
    selectedId: {
      type: String,
    },
  },
  data() {
    return {
      numIconsPerRow: 8,
    };
  },
  computed: {
    icons() {
      return this.blockConfig.state.options.icons.slice(0, 32);
    },
    iconRows() {
      const result = [];
      const numBins = Math.ceil(this.icons.length / this.numIconsPerRow);
      for (let n = 0; n < numBins; n += 1) {
        const tempRow = [];
        for (let i = 0; i < this.numIconsPerRow; i += 1) {
          if (n * this.numIconsPerRow + i < this.icons.length) {
            tempRow.push(this.icons[n * this.numIconsPerRow + i]);
          }
        }
        result.push(tempRow);
      }
      return result;
    },
    containerStyle() {
      return {
        width: '344px', // 32 * 8 + 16 * 2 + 8 * 7 = 256 + 32 + 56 = 344
        // height: '100%',
        borderRadius: this.appTheme.borderRadius.large,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: `${this.appTheme.spacing.s4} 0px`,
        background: this.appTheme.palette.neutral[0],
      };
    },
    sectionStyle() {
      return {
        padding: `0px ${this.appTheme.spacing.s4}`,
        width: '100%',
      };
    },

  },
  methods: {
  },
  mounted() {
    console.log(this.iconRows);
  },
};
</script>

<style scoped>
.smooth {
  --smooth-corners: 4;
  mask-image: paint(smooth-corners);
}
</style>
