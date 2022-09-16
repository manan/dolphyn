<template>
  <div :style="containerStyle">
    <div
      v-for="item in vProps.items"
      :key="item"
      :style="userContainerStyle"
    >
      <div style="margin-right: 6px;">
        <UserIcon :user="item" :size="18" />
      </div>
      <div :style="nameStyle">{{ item.fname }} {{ item.lname }}</div>
    </div>
  </div>
</template>

<script>
import UserIcon from '@/components/Common/User/UserIcon.vue';

export default {
  name: 'UserType',
  components: {
    UserIcon,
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
      userContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        flexShrink: '0',
        minWidth: '0',
        height: '18px',
        borderRadius: '4px',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        margin: '0 10px 6px 0',
      },
      nameStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
    };
  },
  computed: {
    containerStyle() {
      if (this.vProps.isRestrictedView) {
        return {
          display: 'flex',
          overflow: 'hidden',
          paddingTop: '8px',
          paddingBottom: '2px',
        };
      }
      return this.containerStyleDefault;
    },
  },
};
</script>
