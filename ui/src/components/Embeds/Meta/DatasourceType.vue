<template>
  <div :style="containerStyle">
    <div :style="dsContainerStyle">
      <div style="margin-right: 6px;">
        <img :src="imgSrcPath(vProps.icon)" :style="iconStyle" />
      </div>
      <div :style="nameStyle">{{ vProps.name }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DatasourceType',
  components: {
  },
  props: {
    vProps: {
      name: String,
      icon: String,
    },
  },
  data() {
    return {
      containerStyle: {
        display: 'flex',
        flexWrap: 'wrap',
        paddingTop: '8px',
        paddingBottom: '2px',
      },
      dsContainerStyle: {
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
      iconStyle: {
        height: '18px',
        width: '18px',
        flexShrink: '0',
      },
    };
  },
  computed: {
  },
};
</script>
