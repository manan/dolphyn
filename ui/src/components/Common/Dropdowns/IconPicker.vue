<!-- eslint-disable max-len -->
<template>
  <div :style="containerStyle">
    <div :style="{ width: '100%', height: '40px', paddingLeft: appTheme.spacing.s3, paddingRight: appTheme.spacing.s2, display: 'flex', gap: '4px', justifyContent: 'flex-start', alignItems: 'center', borderBottom: `1px solid ${appTheme.palette.neutral[100]}` }">
      <div :style="{ position: 'relative' }">
        <Button title="Icons" :state="selectedType === 'icons' ? 'selected' : null" @click="selectedType = 'icons'"/>
        <div v-if="selectedType === 'icons'" :style="{ position: 'absolute', border: `1px solid ${appTheme.palette.neutral[900]}`, borderRadius: '1px', height: '1px', width: '100%', transform: 'translateY(6px)' }"></div>
      </div>
      <div :style="{ position: 'relative' }">
        <Button title="Emojis" :state="selectedType === 'emojis' ? 'selected' : null" @click="selectedType = 'emojis'" />
        <div v-if="selectedType === 'emojis'" :style="{ position: 'absolute', border: `1px solid ${appTheme.palette.neutral[900]}`, borderRadius: '1px', height: '1px', width: '100%', transform: 'translateY(6px)' }"></div>
      </div>
      <div :style="{ flexGrow: 1, flexShrink: 1 }"></div>
      <Button title="Remove" @click="$emit('selected-item-id', null)" />
    </div>
    <div :style="{ padding: appTheme.spacing.s4, position: 'relative', height: '64px', width: '100%' }">
      <Input
        :focused="true"
        @keydown.up.prevent
        :placeholder="`Search for an ${selectedType.slice(0, -1)}`"
        v-model="query"
        :style="{ height: '100%', width: '100%' }"
      />
    </div>
    <div v-bind="containerProps" :style="{ padding: `0 ${appTheme.spacing.s4} ${appTheme.spacing.s4} ${appTheme.spacing.s4}`, height: '166px', width: '100%' }">
      <div v-bind="wrapperProps" :style="{ display: 'flex', flexDirection: 'column', gap: '8px' }">
        <div
          v-for="{ index } in list"
          :key="index"
          :style="{ display: 'flex', gap: appTheme.spacing.s2, justifyContent: 'flex-start', alignItems: 'center' }"
        >
          <StackedButton
            v-for="item in itemRows[index]"
            :key="item?.id"
            :style="{ height: '32px', width: '32px' }"
            :isSelected="item?.id === selectedId"
            @click="$emit('selected-item-id', item.id)"
          >
            <template v-slot:top>
              <Icon :src="item.value" :isFromLibrary="selectedType === 'icons'" :isEmoji="selectedType === 'emojis'"
                :vProps="{ height: 20, width: 20 }" />
            </template>
          </StackedButton>
        </div>
        <div v-if="list.length === 0" :style="{ marginLeft: '8px' }">
          No matching {{ selectedType }} found.
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
import { ref, inject, computed, watch, toRefs } from 'vue';
import StackedButton from '@/components/Common/Button/StackedButton.vue';
import Button from '@/components/Common/Button/Button.vue';
import Input from '@/components/Common/Input.vue';
import Icon from '@/components/Common/Icon.vue';

import { useFuse } from '@vueuse/integrations/useFuse';
import { useVirtualListVertical } from '@/utilities/useVirtualListVertical';

export default {
  setup(props) {
    const blockConfig = inject('blockConfig');
    const numItemsPerRow = ref(8);
    const { selectedId } = toRefs(props);

    const icons = computed(() => blockConfig.state.options.icons.slice(0, 560));
    const emojis = computed(() => blockConfig.state.options.emojis);

    // selectedType
    console.log(selectedId.value);
    const isSelectedIdInIcons = selectedId?.value == null || selectedId?.value === '' || selectedId?.value?.includes('Icon');
    const selectedType = ref(isSelectedIdInIcons ? 'icons' : 'emojis');
    const items = computed(() => (selectedType.value === 'icons' ? icons.value : emojis.value));

    // use query to filter items
    const query = ref('');
    const { results } = useFuse(query, items, {
      fuseOptions: {
        keys: [
          { name: 'id', weight: 1 },
        ],
        includeScore: true,
      },
      matchAllWhenSearchEmpty: true,
    });

    const filteredItems = computed(() => results.value.filter((r) => r.score < 0.3 || r.score == null).map((r) => r.item));

    // create bins
    const itemRows = computed(() => {
      const result = [];
      const numBins = Math.ceil(filteredItems.value.length / numItemsPerRow.value);
      for (let n = 0; n < numBins; n += 1) {
        const tempRow = [];
        for (let i = 0; i < numItemsPerRow.value; i += 1) {
          if (n * numItemsPerRow.value + i < filteredItems.value.length) {
            tempRow.push(filteredItems.value[n * numItemsPerRow.value + i]);
          }
        }
        result.push(tempRow);
      }
      return result;
    });

    // virtual list logic
    const itemRowsMapped = computed(() => itemRows.value.map((i) => ({ height: 32 })));
    const { list, containerProps, wrapperProps, scrollTo } = useVirtualListVertical(
      itemRowsMapped,
      {
        itemHeight: (i) => (itemRowsMapped.value[i].height + 8),
        overscan: 2,
      },
    );

    return { selectedType, query, filteredItems, itemRows, containerProps, wrapperProps, list };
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
    };
  },
  computed: {
    containerStyle() {
      return {
        width: '344px', // 32 * 8 + 16 * 2 + 8 * 7 = 256 + 32 + 56 = 344
        borderRadius: this.appTheme.borderRadius.large,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: `${this.appTheme.spacing.s4} 0px 0px 0px`,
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
