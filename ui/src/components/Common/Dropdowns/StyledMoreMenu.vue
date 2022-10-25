<!-- eslint-disable max-len -->
<template>
  <Menu as="div" :style="{ position: 'relative', width: '28px', border: 'none' }" v-slot="{ open }" nullable>
    <MenuButton
      :style="{ borderRadius: appTheme.borderRadius.large, cursor: 'default', select: 'none', width: '28px', height: '28px', background: appTheme.palette.neutral[0], border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }"
    >
      <Button
        :leftIcon="{ icon: assetUrl('icon-more.svg'), iconSize: '18px', vProps: { stroke: appTheme.palette.neutral[900] } }"
        :style="{ width: '28px', height: '28px' }"
      />
    </MenuButton>
    <MenuItems as="div" :style="{ position: 'absolute', transform: 'translateX(-84%)', background: appTheme.palette.neutral[0], borderRadius: appTheme.borderRadius.large, padding: `${appTheme.spacing.s1} 0`, marginTop: appTheme.spacing.s1, boxShadow: 'var(--shadow-elevation-medium)', border: `1px solid ${appTheme.palette.neutral[100]}`, zIndex: open ? 1 : 0, maxHeight: '500px', width: '180px', overflow: 'hidden auto' }">
      <MenuItem
        v-for="item in items"
        :key="item?.id"
        :value="item"
        as="template"
        v-slot="{ active }"
      >
        <div
          :style="{ height: '36px', width: '100%', padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, fontSize: appTheme.fontSize.f4, background: active ? appTheme.palette.neutral[100] : appTheme.palette.neutral[0], cursor: 'pointer', select: 'none', position: 'relative', display: 'flex', alignItems: 'center', gap: '16px' }"
          @click="$emit('selected-item-id', item?.id)"
        >
          <Icon :src="assetUrl(item.icon)" v-if="item.icon" :vProps="{ height: 14, width: 14 }" />
          <span>{{ item?.name }}</span>
        </div>
      </MenuItem>
    </MenuItems>
  </Menu>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
import { ref, computed, toRefs, watch } from 'vue';
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
} from '@headlessui/vue';

import Icon from '@/components/Common/Icon.vue';
import Button from '@/components/Common/Button/Button.vue';

export default {
  setup(props, context) {
    const images = import.meta.globEager('@/assets/icons/*.svg', { as: 'url' });
    const assetUrl = (name) => images[Object.keys(images).find((path) => path.endsWith(name))];
    return { assetUrl };
  },
  emits: ['selected-item-id'],
  components: {
    Menu,
    MenuButton,
    MenuItems,
    MenuItem,
    Icon,
    Button,
  },
  props: {
    items: {
      type: Array,
    },
  },
};
</script>

<style scoped>

</style>
