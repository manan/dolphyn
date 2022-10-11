<!-- eslint-disable max-len -->
<template>
  <Combobox v-model="selectedItem" as="div" :style="{ height: '36px', width: '100%' }" v-slot="{ open }" nullable>
    <div :style="{ position: 'relative', width: '100%'}">
      <Icon :src="assetUrl(selectedItemIcon)" v-if="selectedItemIcon" :vProps="{ height: 14, width: 14 }" :style="{ position: 'absolute', left: appTheme.spacing.s2, top: appTheme.spacing.s3, transform: 'translate(2px, -2px)' }" />
      <ComboboxInput
        @change="query = $event.target.value"
        :displayValue="(item) => item?.name"
        :style="{ height: '36px', width: '100%', borderRadius: appTheme.borderRadius.large, border: `1px solid ${appTheme.palette.neutral[100]}`, padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, paddingLeft: selectedItemIcon ? '40px' : appTheme.spacing.s3, fontSize: appTheme.fontSize.f4 }"
      />
      <ComboboxButton
        :style="{ position: 'absolute', right: '0px', top: '0px', bottom: '0px', left: '0px', display: 'flex', alignItems: 'center', justifyContent: 'start', paddingLeft: appTheme.spacing.s2, paddingRight: appTheme.spacing.s1, borderRadius: appTheme.borderRadius.large, border: 'none', background: 'transparent', cursor: 'default', opacity: 1 }"
      >
        <span v-if="selectedItem == null && !open" :style="{ color: appTheme.palette.neutral[300] }">{{ placeholder }}</span>
      </ComboboxButton>
    </div>
    <ComboboxOptions as="div" :style="{ background: appTheme.palette.neutral[0], borderRadius: appTheme.borderRadius.large, padding: `${appTheme.spacing.s1} 0`, marginTop: appTheme.spacing.s1, boxShadow: 'var(--shadow-elevation-medium)', border: `1px solid ${appTheme.palette.neutral[100]}`, position: 'relative', zIndex: open ? 1 : 0, maxHeight: '500px', overflow: 'hidden auto' }" v-if="open">
      <div
        v-if="filteredItems.length === 0 && query !== ''"
        :style="{ position: 'relative', cursor: 'default', select: 'none', color: appTheme.palette.neutral[700], padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, fontSize: appTheme.fontSize.f4 }"
      >
        Nothing found.
      </div>
      <ComboboxOption
        v-for="item in filteredItems"
        :key="item?.id"
        :value="item"
        as="template"
        v-slot="{ active, selected }"
      >
        <div :style="{ height: '36px', width: '100%', padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, fontSize: appTheme.fontSize.f4, background: active ? appTheme.palette.neutral[100] : appTheme.palette.neutral[0], cursor: 'default', select: 'none', position: 'relative', display: 'flex', alignItems: 'center', gap: '16px' }">
          <Icon :src="assetUrl(item.icon)" v-if="item.icon" :vProps="{ height: 14, width: 14 }" />
          <span>{{ item?.name }}</span>
          <Icon v-if="selected" :src="checkIcon" :vProps="{ height: 14, width: 14 }" :style="{ position: 'absolute', right: appTheme.spacing.s2, top: appTheme.spacing.s3 }" />
        </div>
      </ComboboxOption>
    </ComboboxOptions>
  </Combobox>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
import { ref, computed, toRefs, watch } from 'vue';
import {
  Combobox,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
  ComboboxButton,
} from '@headlessui/vue';
import { useFuse } from '@vueuse/integrations/useFuse';

import Icon from '@/components/Common/Icon.vue';
import downIcon from '@/assets/icons/icon-chevron-down.svg';
import checkIcon from '@/assets/icons/icon-check.svg';

export default {
  setup(props, context) {
    const images = import.meta.globEager('@/assets/icons/*.svg', { as: 'url' });
    const assetUrl = (name) => images[Object.keys(images).find((path) => path.endsWith(name))];

    const { selectedId, items } = toRefs(props);

    // selected item
    const selectedIndex = Math.max(items.value.map((item) => item.id).indexOf(selectedId.value), -1);
    const selectedItem = ref(items.value[selectedIndex]);
    const selectedItemId = computed(() => selectedItem?.value?.id);
    const selectedItemIcon = computed(() => selectedItem?.value?.icon);
    watch(() => selectedItemId.value, () => {
      context.emit('selected-item-id', selectedItemId.value);
    });

    // query and filtering items
    const query = ref('');
    const { results } = useFuse(query, items, {
      fuseOptions: {
        keys: [
          { name: 'id', weight: 1 },
          { name: 'value', weight: 1 },
        ],
        includeScore: true,
      },
      matchAllWhenSearchEmpty: true,
    });
    const filteredItems = computed(() => results.value.filter((r) => r.score < 0.3 || r.score == null).map((r) => r.item));

    return { query, filteredItems, selectedItem, selectedItemIcon, downIcon, checkIcon, assetUrl };
  },
  emits: ['selected-item-id'],
  components: {
    Combobox,
    ComboboxInput,
    ComboboxOptions,
    ComboboxOption,
    ComboboxButton,
    Icon,
  },
  props: {
    items: {
      type: Array,
    },
    selectedId: {
      type: String,
    },
    placeholder: {
      type: String,
      default: 'Select an option',
    },
  },
};
</script>

<style scoped>

</style>
