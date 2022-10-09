<template>
  <node-view-wrapper as="span" :style="{ display: 'inline-flex', alignItems: 'center' }">
    <SchemaButton v-bind="propsForSchema">
      <template v-slot:delete>
        <DeleteToken
          :withoutBg="true"
          @click.stop="handleClickOnDelete()"
        />
      </template>
    </SchemaButton>
  </node-view-wrapper>
</template>

<script>
import { nodeViewProps, NodeViewWrapper } from '@tiptap/vue-3';
import { mapGetters } from 'vuex';

import stringIcon from '@/assets/icons/icon-type-string.svg';

import SchemaButton from '@/components/Common/Button/SchemaButton.vue';
import DeleteToken from '@/components/Common/DeleteToken.vue';

export default {
  components: {
    NodeViewWrapper,
    SchemaButton,
    DeleteToken,
  },
  data() {
    return {
      stringIcon,
    };
  },
  props: nodeViewProps,
  computed: {
    tagColor() {
      return this.appTheme.colors.blue;
    },
    propsForSchema() {
      return this.node.attrs.propsForSchema;
    },
    ...mapGetters('modernPages', ['pageObject', 'currPageId']),
  },
  methods: {
    increase() {
      this.updateAttributes({
        count: this.node.attrs.count + 1,
      });
    },
    handleClickOnDelete() {
      // console.log(this.getPos());
      // console.log(this.node.nodeSize);
      // console.log(this.editor.state.doc.content.size);
      this.deleteNode();
      // console.log(this.editor.state.doc.content.size);
    },
  },
  mounted() {
  },
};
</script>

<style>
</style>
