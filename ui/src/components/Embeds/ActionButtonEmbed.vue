<template>
  <Button
    :title="'Action'"
    :size="'large'"
    :purpose="'primary'"
  />
</template>

<script>
import Button from '@/components/Common/Button/Button.vue';

export default {
  name: 'ActionButtonEmbed',
  components: {
    Button,
  },
};
</script>

<style>

</style>
