<template>
  <div>
    App Editor {{ pageId }}
  </div>
</template>

<script>
export default {
  setup() {
    return {};
  },
  props: {
    pageId: {
      type: String,
    },
  },
};

</script>

<style lang="scss" scoped>
</style>
