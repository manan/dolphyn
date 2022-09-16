<template>
  <div v-bind="containerProps">
    <div
      v-bind="wrapperProps"
      :style="{ display: 'flex', flexDirection: 'column', padding: '6px 12px' }"
    >
      <SchemaButton
        v-for="{ index } in list"
        :key="index"
        v-bind="filteredRows[index]"
        :minimal="minimal"
        @toggled-arrow="emit('toggled-arrow', filteredRows[index])"
        @map-to="emit('map-to', { event: $event, variable: filteredRows[index] })"
        @dblclick="emit('dblclick-on-schema-button', filteredRows[index])"
      />
    </div>
  </div>
</template>

<script setup>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable arrow-body-style */
/* eslint-disable no-unused-vars */

import { computed, toRefs } from 'vue';
import { useVirtualListVertical } from '@/utilities/useVirtualListVertical';

import SchemaButton from '@/components/Common/Button/SchemaButton.vue';

// emits
const emit = defineEmits(['dblclick-on-schema-button', 'map-to', 'toggled-arrow']);

// props
const props = defineProps({
  filteredRows: Array,
  minimal: Boolean,
});

const { filteredRows, minimal } = toRefs(props);

const allItems = computed(() => {
  return filteredRows.value.map((i) => {
    return {
      height: 40,
    };
  });
});

const filteredItems = computed(() => {
  return allItems.value;
});

const { list, containerProps, wrapperProps, scrollTo } = useVirtualListVertical(
  filteredItems,
  {
    itemHeight: (i) => (filteredItems.value[i].height + 12),
    overscan: 5,
  },
);

const sectionOneStyle = {
  padding: '6px 12px',
  margin: '8px 0px',
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
  flexShrink: 0,
};
</script>
