<template>
  <div v-bind="containerProps">
    <div v-bind="wrapperProps" :style="{ display: 'flex', flexDirection: 'column' }">
      <MenuButtonForInsert
        v-for="{ index } in list"
        :key="index"
        :title="filteredRows[index].title"
        :subtitle="filteredRows[index].subtitle"
        :icon="filteredRows[index].icon"
        :focused="focusIndex === index"
        tabindex="-1"
        @click.stop="emit('click-on-button', filteredRows[index])"
      />
    </div>
  </div>
</template>

<script setup>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable arrow-body-style */
/* eslint-disable no-unused-vars */
import { watch, computed, toRefs } from 'vue';
import { useVirtualListVertical } from '@/utilities/useVirtualListVertical';

import MenuButtonForInsert from '@/components/Common/Button/MenuButtonForInsert.vue';

// emits
const emit = defineEmits(['click-on-button']);

// props
const props = defineProps({
  filteredRows: Array,
  focusIndex: {
    type: Number,
    default: -1,
  },
});

const { filteredRows } = toRefs(props);

const allItems = computed(() => {
  return filteredRows.value.map((i) => {
    return {
      height: 62,
    };
  });
});

const filteredItems = computed(() => {
  return allItems.value;
});

const { list, containerProps, wrapperProps, scrollTo } = useVirtualListVertical(
  filteredItems,
  {
    itemHeight: (i) => (filteredItems.value[i].height + 8),
    overscan: 5,
  },
);

watch(() => props.focusIndex, (newVal) => {
  if (newVal >= 0) {
    scrollTo(Math.max(0, newVal - 1));
  }
});
</script>
