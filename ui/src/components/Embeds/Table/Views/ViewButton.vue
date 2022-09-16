<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <div :style="iconContainerStyle">
      <Icon
        :src="iconForView"
        :height='14'
        :width='14'
        :style="iconStyle"
      />
    </div>
    <div :style="textContainerStyle">
      <div :style="titleStyle">{{ view.name }}</div>
    </div>
    <div v-if="permissions.outputs.edit" :style="iconButtonContainerStyle">
      <Button
        :leftIcon="{
          icon: moreIcon,
          isSecondary: true,
        }"
        ref="viewEllipsis"
        @click.stop="editView()"
      />
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */

import Icon from '@/components/Common/Icon.vue';
import Button from '@/components/Common/Button/Button.vue';
import moreIcon from '@/assets/icons/icon-more.svg';
import tableIcon from '@/assets/icons/icon-table.svg';
import groupIcon from '@/assets/icons/icon-group.svg';

export default {
  name: 'ViewButton',
  components: {
    Icon,
    Button,
  },
  props: {
    view: Object,
    id: String, // tableId
  },
  data() {
    return {
      hovering: false,
      active: false,
      defaultStyle: {
        display: 'flex',
        alignItems: 'center',
        transition: 'background 20ms ease-in 0s',
        userSelect: 'none',
        cursor: 'pointer',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        width: 'calc(100% - 8px)',
        margin: '0 4px',
        borderRadius: '3px',
        minHeight: '28px',
      },
      iconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '14px',
      },
      iconStyle: {
        flexShrink: '0',
      },
      textContainerStyle: {
        marginLeft: '8px',
        marginRight: '14px',
        minWidth: '0px',
        flex: '1 1 auto',
      },
      titleStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      iconButtonContainerStyle: {
        marginLeft: 'auto',
        marginRight: '14px',
        minWidth: '0px',
        flexShrink: '0px',
      },
      moreIcon,
      tableIcon,
      groupIcon,
    };
  },
  computed: {
    buttonStyle() {
      const style = {
        ...this.defaultStyle,
        color: this.appTheme.headingText,
      };

      if (this.active) {
        return {
          ...style,
          background: this.appTheme.activeBackground,
        };
      } if (this.hovering) {
        return {
          ...style,
          background: this.appTheme.hoverBackground,
        };
      }
      return style;
    },
    iconForView() {
      if (this.view.viewType === 'group') return this.groupIcon;
      return this.tableIcon;
    },
  },
  methods: {
    mouseOver() {
      this.hovering = true;
    },
    mouseLeave() {
      this.hovering = false;
    },
    mouseDown() {
      this.active = true;
    },
    mouseUp() {
      this.active = false;
    },
    editView() {
      const anchor = this.$refs.viewEllipsis.$el.getBoundingClientRect().toJSON();
      const componentData = {
        wantsFocus: true,
        isEditing: true,
        id: this.id, // table id
        viewId: this.view.id,
        name: this.view.name,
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
  },
};
</script>
