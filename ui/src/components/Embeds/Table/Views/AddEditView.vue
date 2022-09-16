<template>
  <div :style="containerStyle">
    <div :style="scrollerStyle">
      <div :style="sectionZeroStyle">
        <div :style="controlContainerstyle">
          <Input
            :focused="true"
            v-model="viewName"
            placeholder="View name"
            @keyup.enter.stop="nameChanged()"
          />
        </div>
      </div>
      <div :style="defaultSectionStyle" v-if="!vProps.isEditing">
        <ViewTypeButton
          v-for="view in viewTypes"
          :key="view"
          :view="view"
          :isSelected="viewType === view.type"
          @click.stop="setViewType(view.type)"
        />
      </div>
      <div v-if="vProps.isEditing" :style="sectionStyle">
        <ContextMenuButton
          title="Duplicate"
          :iconPath="duplicateIcon"
          @click.stop="duplicateView()"
        />
        <ContextMenuButton
          v-if="showDelete"
          title="Delete"
          :iconPath="trashIcon"
          @click.stop="deleteView()"
        />
      </div>
      <div v-else :style="buttonSectionStyle">
        <div :style="controlContainerstyle">
          <Button
            title="Create"
            :size="'large'"
            :purpose="'primary'"
            @click.stop="createViewWrapper()"
            :style="createButtonStyle"
          />
        </div>
      </div>
    </div>
    <footer :style="footerStyle">
      <HelpContextMenuButton
        title="Learn how to use dataframe views"
        :href="docs.table.views"
      />
    </footer>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
import { mapGetters } from 'vuex';

import Input from '@/components/Common/Input.vue';
import Button from '@/components/Common/Button/Button.vue';
import HelpContextMenuButton from '@/components/Help/HelpContextMenuButton.vue';
import ContextMenuButton from '@/components/Common/Button/ContextMenuButton.vue';

import duplicateIcon from '@/assets/icons/icon-duplicate.svg';
import trashIcon from '@/assets/icons/icon-trash.svg';
import tableIcon from '@/assets/icons/icon-table.svg';
import groupIcon from '@/assets/icons/icon-group.svg';

import ViewTypeButton from './ViewTypeButton.vue';

export default {
  name: 'AddEditView',
  props: {
    vProps: Object,
  },
  components: {
    Input,
    Button,
    HelpContextMenuButton,
    ContextMenuButton,
    ViewTypeButton,
  },
  data() {
    return {
      viewCreated: false,
      viewType: 'table',
      viewName: '',
      viewTypes: [
        {
          type: 'table',
          name: 'Table',
          description: 'A snapshot of sorts, filters and colors on the dataframe.',
          icon: tableIcon,
        },
        {
          type: 'group',
          name: 'Group',
          description: 'A snapshot of groupings / aggregations on the dataframe.',
          icon: groupIcon,
        },
      ],
      defaultContainerStyle: {
        width: '280px',
        minWidth: '180px',
        position: 'relative',
        overflow: 'hidden auto',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: '1',
        maxWidth: 'calc(100vw - 24px)',
        height: '100%',
        maxHeight: '80vh',
      },
      scrollerStyle: {
        flexGrow: '1',
        minHeight: '0px',
        overflow: 'hidden auto',
      },
      sectionZeroStyle: {
        padding: '6px 0',
        marginTop: '8px',
      },
      defaultSectionStyle: {
        padding: '6px 0',
      },
      buttonSectionStyle: {
        padding: '6px 0',
        marginBottom: '6px',
      },
      controlContainerstyle: {
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.2',
        width: 'auto',
        userSelect: 'none',
        minHeight: '28px',
        fontSize: '0.875rem',
        margin: '0 14px',
        flex: '1 1 auto',
      },
      createButtonStyle: {
        width: '100%',
        maxWidth: '300px',
        margin: 'auto',
      },
      infoContainerStyle: {
        display: 'flex',
        userSelect: 'none',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        width: '100%',
        minHeight: '45px',
        padding: '4px 0',
        cursor: 'pointer',
      },
      iconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '14px',
        marginTop: '1px',
        alignSelf: 'flex-start',
      },
      iconStyle: {
        width: '14px',
        height: '14px',
        flexShrink: '0',
      },
      textContainerStyle: {
        marginLeft: '8px',
        marginRight: '14px',
        flex: '1 1 auto',
        minWidth: '0px',
      },
      defaultTextStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      textCheckContainerStyle: {
        display: 'flex',
      },
      checkContainerStyle: {
        marginLeft: 'auto',
        marginRight: '14px',
        width: '14px',
        flexShrink: '0',
      },
      checkStyle: {
        width: '100%',
        height: '100%',
        display: 'block',
        flexShrink: '0',
      },
      duplicateIcon,
      trashIcon,
      tableIcon,
      groupIcon,
    };
  },
  computed: {
    showDelete() {
      // do not allow delete on default view
      return this.vProps.viewId !== this.defaultViewId;
    },
    ...mapGetters('modernTables', ['defaultViewId']),
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.popupBackground,
      };
    },
    sectionStyle() {
      return {
        ...this.defaultSectionStyle,
        marginTop: '1px',
        // boxShadow: `${this.appTheme.border} 0px -1px 0px`,
      };
    },
    textStyle() {
      return {
        ...this.defaultTextStyle,
        color: this.appTheme.headingText,
      };
    },
    subtitleStyle() {
      return {
        ...this.defaultTextStyle,
        whiteSpace: 'normal',
        marginTop: '2px',
        fontSize: '0.75rem',
        lineHeight: '1.4',
        color: this.appTheme.subtitleText,
      };
    },
    footerStyle() {
      return {
        flexShrink: '0',
        boxShadow: `${this.appTheme.border} 0px -1px 0px`,
        marginTop: '1px',
      };
    },
  },
  watch: {
  },
  methods: {
    constructEventObject(action) {
      return {
        id: this.vProps.id,
        name: this.viewName,
        viewId: this.vProps.viewId,
        action,
      };
    },
    createViewWrapper() {
      // console.log('creating view from click button handler');
      this.createView();
      this.viewCreated = true;
    },
    createView() {
      if (this.viewCreated) return;
      if (this.viewName === '') {
        this.viewName = 'Untitled';
      }
      // console.log(this.constructEventObject('createView'));
      // console.log('emitting createView event');
      this.emitter.emit('did-take-view-action', { ...this.constructEventObject('createView'), viewType: this.viewType });
      this.exit();
    },
    renameView() {
      if (this.viewName === '') {
        this.viewName = 'Untitled';
      }

      this.emitter.emit('did-take-view-action', this.constructEventObject('renameView'));
      this.exit();
    },
    nameChanged() {
      if (this.vProps.isEditing) {
        this.renameView();
        return;
      }
      // console.log('creating view from nameChanged');
      this.createView();
      this.viewCreated = true;
    },
    duplicateView() {
      this.emitter.emit('did-take-view-action', this.constructEventObject('duplicateView'));
      this.exit();
    },
    deleteView() {
      this.emitter.emit('did-take-view-action', this.constructEventObject('deleteView'));
      this.exit();
    },
    setViewType(type) {
      this.viewType = type;
    },
    exit() {
      if (this.vProps.isPopup2) {
        this.hidePopup2();
        return;
      }
      this.hidePopup();
    },
  },
  mounted() {
    if (this.vProps.isEditing) {
      this.viewName = this.vProps.name;
    }
  },
  unmounted() {
  },
};
</script>
