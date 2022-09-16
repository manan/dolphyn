<template>
  <div :style="containerStyle">
    <Tag
      v-for="item in vProps.items"
      :key="item"
      :tag="item.name"
      :color="appTheme.tags[item.color] ?? appTheme.tags[mapFromValueToIdForTag(item.color)]"
      :style="tagStyle"
    />
  </div>
</template>

<script>
import Tag from '@/components/Common/Tag/Tag.vue';

export default {
  name: 'TagType',
  components: {
    Tag,
  },
  props: {
    vProps: {
      type: Object,
    },
  },
  data() {
    return {
      containerStyleDefault: {
        display: 'flex',
        flexWrap: 'wrap',
        paddingTop: '8px',
        paddingBottom: '2px',
      },
      tagStyle: {
        margin: '0 6px 6px 0',
      },
    };
  },
  computed: {
    containerStyle() {
      if (this.vProps.isRestrictedView) {
        return {
          display: 'flex',
          overflow: 'hidden',
          gap: '4px',
          paddingTop: '8px',
          paddingBottom: '2px',
        };
      }
      return this.containerStyleDefault;
    },
  },
};
</script>
