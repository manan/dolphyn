<template>
  <div :style="containerStyle">
    <HeadingComponent
      text="Views for"
      :icon="tableIcon"
      :target="tableTitle"
      helpLink="https://dolphyn.io"
    />
    <div :style="scrollerStyle">
      <div :style="sectionStyle">
        <ViewButton
          v-for="view in viewsList"
          :key="view"
          :view="view"
          :id="vProps.id"
          @click="changeDfView(view.id)"
        />
      </div>
      <div v-if="permissions.outputs.edit" :style="addContainerStyle">
        <!-- <ContextMenuButton
          title="Add a view"
          :iconPath="imgSrcPath('icon-add-blue')"
          :isBlue="true"
          ref="addViewBtn"
          @click="addView()"
        /> -->
        <ContextMenuButton
          title="Add a view"
          :isBlue="true"
          ref="addViewBtn"
          @click="addView()"
        />
      </div>
    </div>
  </div>
</template>
<script>
import { mapGetters } from 'vuex';
import HeadingComponent from '@/components/Common/HeadingComponent.vue';
import ContextMenuButton from '@/components/Common/Button/ContextMenuButton.vue';

import tableIcon from '@/assets/icons/icon-table.svg';

import ViewButton from './ViewButton.vue';

export default {
  name: 'Views',
  components: {
    HeadingComponent,
    ViewButton,
    ContextMenuButton,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      defaultContainerStyle: {
        display: 'flex',
        flexDirection: 'column',
        minWidth: '340px',
        maxWidth: '400px',
        height: '100%',
        maxHeight: '70vh',
      },
      scrollerStyle: {
        flexGrow: '1',
        overflow: 'hidden auto',
        minHeight: '0',
      },
      sectionStyle: {
        padding: '6px 0',
      },
      tableIcon,
    };
  },
  computed: {
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.popupBackground,
      };
    },
    addContainerStyle() {
      return {
        ...this.sectionStyle,
        marginTop: '1px',
        boxShadow: `${this.appTheme.border} 0px -1px 0px`,
      };
    },
    tableTitle() {
      const dfName = this.dfName(this.vProps.id);
      if (dfName == null) return 'df';
      return dfName;
    },
    viewsList() {
      const views = this.views(this.vProps.id);
      const keys = Object.keys(views);
      return keys.filter((x) => x != null && x !== 'undefined' && x !== 'null').map((x) => views[x]);
    },
    ...mapGetters('modernTables', ['dfName']),
    ...mapGetters('codeEnv', ['varDataFrameList']),
    ...mapGetters('modernTables', ['views']),
  },
  methods: {
    addView() {
      const anchor = this.$refs.addViewBtn.$el.getBoundingClientRect().toJSON();
      const componentData = {
        wantsFocus: true,
        isEditing: false,
        id: this.vProps.id, // table id
        isPopup2: true,
      };

      const component = {
        name: 'AddEditView',
        props: {
          ...componentData,
        },
      };

      this.showPopup2(component, anchor, 280);
    },
    changeDfView(viewId) {
      this.emitter.emit('did-take-view-action', { id: this.vProps.id, viewId, action: 'toggleView' });
      this.exit();
    },
    exit() {
      this.hidePopup();
    },
  },
  mounted() {
  },
};
</script>
