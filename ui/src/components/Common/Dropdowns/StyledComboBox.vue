<!-- eslint-disable max-len -->
<template>
  <Combobox v-model="selectedItem" as="div" :style="{ height: '36px', width: '100%' }" v-slot="{ open }" nullable>
    <div :style="{ position: 'relative', width: '100%'}">
      <ComboboxInput
        @change="query = $event.target.value"
        :displayValue="(item) => item?.name"
        :style="{ height: '36px', width: '100%', borderRadius: appTheme.borderRadius.large, border: `1px solid ${appTheme.palette.neutral[100]}`, padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, fontSize: appTheme.fontSize.f4  }"
      />
      <ComboboxButton
        :style="{ position: 'absolute', right: '0px', top: '0px', bottom: '0px', left: '0px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingRight: appTheme.spacing.s1, borderRadius: appTheme.borderRadius.large, border: 'none', background: 'transparent', cursor: 'default', opacity: 1 }"
      >
        <!-- <Icon :src="downIcon" :style="{ transform: 'translate(0px, -3px)'}" :isSecondary="true" /> -->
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
        <div :style="{ height: '36px', width: '100%', padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, fontSize: appTheme.fontSize.f4, background: active ? appTheme.palette.neutral[100] : appTheme.palette.neutral[0], cursor: 'default', select: 'none', position: 'relative' }">
          <span>{{ item?.name }}</span>
          <Icon v-if="selected" :src="checkIcon" :vProps="{ height: 18, width: 18 }" :style="{ position: 'absolute', right: appTheme.spacing.s2, top: appTheme.spacing.s2 }" />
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

import Icon from '@/components/common/Icon.vue';
import downIcon from '@/assets/icons/icon-chevron-down.svg';
import checkIcon from '@/assets/icons/icon-check.svg';

export default {
  setup(props, context) {
    const { selectedId, items } = toRefs(props);

    // selected item
    const selectedIndex = Math.max(items.value.map((item) => item.id).indexOf(selectedId.value), -1);
    const selectedItem = ref(items.value[selectedIndex]);
    const selectedItemId = computed(() => selectedItem?.value?.id);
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

    return { query, filteredItems, selectedItem, downIcon, checkIcon };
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
  },
};
</script>

<style scoped>

</style>
