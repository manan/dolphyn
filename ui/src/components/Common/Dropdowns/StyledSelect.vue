<!-- eslint-disable max-len -->
<template>
  <Listbox v-model="selectedItem" as="div" :style="{ height: '36px', width: '100%' }" v-slot="{ open }" nullable>
    <div :style="{ position: 'relative', zIndex: open ? 1 : 0 }">
      <div :style="{ position: 'relative', width: '100%'}">
        <ListboxButton
          :style="{ padding: 0, height: '36px', width: '100%', borderRadius: appTheme.borderRadius.large, border: 'none', background: appTheme.palette.neutral[0], fontSize: appTheme.fontSize.f4, select: 'none', position: 'relative' }"
        >
          <Button
            alignment="flex-start"
            :style="{ height: '36px', width: '100%', borderRadius: appTheme.borderRadius.large, border: `1px solid ${appTheme.palette.neutral[100]}`, padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, fontSize: appTheme.fontSize.f4, select: 'none', position: 'relative', gap: '16px' }"
          >
            <template v-slot:left>
              <Icon :src="assetUrl(selectedItemIcon)" v-if="selectedItemIcon" :vProps="{ height: 14, width: 14 }" :style="{}" />
            </template>
            <template v-slot:content>
              <span v-if="selectedItem?.name">{{ selectedItem?.name }}</span>
              <span :style="{ color: appTheme.palette.neutral[300] }" v-else>{{ placeholder }}</span>
            </template>
          </Button>
        </ListboxButton>
      </div>
      <ListboxOptions as="div" :style="{ background: appTheme.palette.neutral[0], borderRadius: appTheme.borderRadius.large, padding: `${appTheme.spacing.s1} 0`, marginTop: appTheme.spacing.s1, boxShadow: 'var(--shadow-elevation-medium)', border: `1px solid ${appTheme.palette.neutral[100]}`, position: 'absolute', zIndex: open ? 1 : 0, maxHeight: '500px', overflow: 'hidden auto', width: '100%' }" v-if="open">
        <div
          v-if="items.length === 0 && query !== ''"
          :style="{ position: 'relative', cursor: 'default', select: 'none', color: appTheme.palette.neutral[700], padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, fontSize: appTheme.fontSize.f4 }"
        >
          Nothing found.
        </div>
        <ListboxOption
          v-for="item in items"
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
        </ListboxOption>
      </ListboxOptions>
    </div>
  </Listbox>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
import { ref, computed, toRefs, watch } from 'vue';
import {
  Listbox,
  ListboxOptions,
  ListboxOption,
  ListboxButton,
} from '@headlessui/vue';
import { useFuse } from '@vueuse/integrations/useFuse';
import Button from '@/components/Common/Button/Button.vue';
import Icon from '@/components/Common/Icon.vue';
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

    return { selectedItem, selectedItemIcon, checkIcon, assetUrl };
  },
  emits: ['selected-item-id'],
  components: {
    Listbox,
    ListboxOptions,
    ListboxOption,
    ListboxButton,
    Icon,
    Button,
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
      default: 'Select an item',
    },
  },
};
</script>

<style scoped>

</style>
