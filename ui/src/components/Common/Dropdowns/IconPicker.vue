<!-- eslint-disable max-len -->
<template>
  <div :style="containerStyle">
    <div :style="{ width: '100%', height: '40px', paddingLeft: appTheme.spacing.s3, paddingRight: appTheme.spacing.s2, display: 'flex', justifyContent: 'flex-start', alignItems: 'center', borderBottom: `1px solid ${appTheme.palette.neutral[100]}` }">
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
    <div :style="{ display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: 'flex-start', alignItems: 'flex-start', padding: `0 ${appTheme.spacing.s4} ${appTheme.spacing.s4} ${appTheme.spacing.s4}`, height: '168px', width: '100%', overflow: 'hidden auto' }">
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
      <div v-if="iconRows.length === 0">
        No matching icons found.
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
import { ref, inject, computed } from 'vue';
import StackedButton from '@/components/Common/Button/StackedButton.vue';
import Button from '@/components/Common/Button/Button.vue';
import Input from '@/components/Common/Input.vue';
import Icon from '@/components/Common/Icon.vue';

import { useFuse } from '@vueuse/integrations/useFuse';

export default {
  setup() {
    const blockConfig = inject('blockConfig');
    const icons = computed(() => blockConfig.state.options.icons.slice(0, 560));
    const query = ref('');
    const { results } = useFuse(query, icons, {
      fuseOptions: {
        keys: [
          { name: 'value', weight: 1 },
        ],
        includeScore: true,
      },
      matchAllWhenSearchEmpty: true,
    });
    const filteredIcons = computed(() => results.value.filter((r) => r.score < 0.3 || r.score == null).map((r) => r.item));

    return { query, filteredIcons };
  },
  components: {
    StackedButton,
    Button,
    Input,
    Icon,
  },
  emits: ['selected-item-id'],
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
    iconRows() {
      const result = [];
      const numBins = Math.ceil(this.filteredIcons.length / this.numIconsPerRow);
      for (let n = 0; n < numBins; n += 1) {
        const tempRow = [];
        for (let i = 0; i < this.numIconsPerRow; i += 1) {
          if (n * this.numIconsPerRow + i < this.filteredIcons.length) {
            tempRow.push(this.filteredIcons[n * this.numIconsPerRow + i]);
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
        padding: `${this.appTheme.spacing.s3} 0px 0px 0px`,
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
  },
};
</script>

<style scoped>
.smooth {
  --smooth-corners: 4;
  mask-image: paint(smooth-corners);
}
</style>
