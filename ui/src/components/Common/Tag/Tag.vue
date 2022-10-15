<template>
  <div :style="containerStyle">
    <div :style="textStyle">{{ tag }}</div>
    <DeleteToken
      v-if="showDelete"
      :withoutBg="true"
      @click.stop="deleteToken()"
    />
  </div>
</template>

<script>
import DeleteToken from '@/components/Common/DeleteToken.vue';

export default {
  name: 'Tag',
  emits: ['delete-tag'],
  props: {
    tag: String,
    color: String,
    showDelete: {
      type: Boolean,
      default: false,
    },
  },
  components: {
    DeleteToken,
  },
  data() {
    return {
      defaultContainerStyle: {
        display: 'inline-flex',
        alignItems: 'center',
        flexShrink: '1',
        height: '18px',
        borderRadius: '3px',
        paddingLeft: '6px',
        paddingRight: '6px',
        fontSize: '0.875rem',
        fontWeight: '500',
        lineHeight: '1.2',
        margin: '0',
      },
      textStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
    };
  },
  computed: {
    containerStyle() {
      const style = {
        ...this.defaultContainerStyle,
        background: this.rgbWithOpacity(this.color, this.tagOpacity),
        color: this.appTheme.palette.neutral[900],
      };

      if (this.showDelete) {
        return {
          ...style,
          paddingRight: '0px',
        };
      }

      return style;
    },
  },
  methods: {
    deleteToken() {
      this.$emit('delete-tag');
    },
  },
};
</script>
