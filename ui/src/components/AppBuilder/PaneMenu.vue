<template>
  <div :style="containerStyle">
    <PaneHeader
      :hasBackButton="menu?.context?.hasBackButton"
      :hasCloseButton="menu?.context?.hasCloseButton"
      :backButtonId="menu?.context?.backButtonId"
      @clicked-back-button="handleClickedBackButton(menu?.context?.backButtonId)"
      @clicked-close-button="handleClickedCloseButton()"
      v-if="showPaneHeader && menu.displayName"
    />
    <div :style="innerContainerStyle" v-if="showPaneHeader && menu.displayName">
      <div :style="nameContainerStyle" v-if="menu.displayName">
        <div :style="nameStyle">{{ menu.displayName }}</div>
        <div :style="subNameStyle" v-if="menu?.context?.subtitle">
          {{ menu?.context?.subtitle }}
        </div>
        <div :style="messageContainerStyle" v-if="showMessage">
          <div :style="innerMessageWrap">
            <Icon
              :src="warningIcon"
              :height='18'
              :width='18'
              :style="warningIconStyle"
            />
            <div>{{ messageForAuth }}</div>
          </div>
          <Button
            :title="showAuthButton ? 'Authenticate' : 'Coming soon'"
            :purpose="'primary'"
            @click.stop="setupAuth()"
            style="height: 28px;"
          />
        </div>
      </div>
    </div>
    <component
      v-if="isOpen"
      :is="componentForMenu(menu)"
      :vProps="{ pageId, ...menu.context }"
      :pageId="pageId"
      :inStickyMenu="true"
    />
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */

import { mapGetters } from 'vuex';

// import CommentHouse from '@/components/Comments/CommentHouse.vue';
import InsertSchemaMenu from '@/components/Pane/InsertSchemaMenu.vue';
import InsertListMenu from '@/components/Pane/InsertListMenu.vue';
import ConfigPane from '@/components/Pane/ConfigPane.vue';
import AppConfigPane from '@/components/Pane/AppConfigPane.vue';
import PageConfigPane from '@/components/Pane/PageConfigPane.vue';

import * as insertMenu from '@/utilities/insertMenu';
import * as customAPIForm from '@/logic/paneMenu/customAPIForm';
import * as insertsAPI from '@/apis/inserts';

import * as helpers from '@/helpers/commonFunctions';
import formSchema from '@/logic/importHelpers/schema';

import warningIcon from '@/assets/icons/icon-warning.svg';

import Button from '@/components/Common/Button/Button.vue';
import Icon from '@/components/Common/Icon.vue';
import PaneHeader from './PaneHeader.vue';

export default {
  name: 'PaneMenu',
  props: {
    menu: Object,
    index: Number,
    pageId: {
      type: String,
    },
    side: {
      type: String,
      default: 'right',
    },
  },
  components: {
    PaneHeader,
    Button,
    Icon,
  },
  inject: ['layout'],
  data() {
    return {
      isOpen: true,
      hovering: false,
      active: false,
      defaultContainerStyle: {
        // overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        minWidth: '180px',
        maxWidth: 'calc(100vw - 24px)',
      },
      defaultButtonStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
        transition: 'background 20ms ease-in 0s',
        cursor: 'pointer',
        width: '24px',
        height: '24px',
        borderRadius: '4px',
      },
      innerContainerStyle: {
        display: 'flex',
        alignItems: 'flex-start',
        // width: '100%',
        padding: '8px 0',
        margin: '0 12px',
      },
      toggleContainerStyle: {
        marginRight: '2px',
        width: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: '0',
        flexShrink: '0',
        minHeight: 'calc(1.5em + 3px + 3px)',
        paddingRight: '2px',
      },
      nameContainerStyle: {
        flex: '1 1 auto',
        minWidth: '1px',
      },
      defaultNameStyle: {
        width: '100%',
        padding: '3px 2px',
        textAlign: 'left',
      },
      defaultToggleStyle: {
        width: '12px',
        height: '12px',
        flexShrink: '0',
        transition: 'transform 200ms ease-out 0s',
      },
      innerMessageWrap: {
        display: 'flex',
        alignItems: 'center',
      },
      warningIconStyle: {
        flexShrink: '0',
        marginRight: '12px',
      },
      warningIcon,
    };
  },
  computed: {
    containerStyle() {
      let style = {
        ...this.defaultContainerStyle,
      };

      if (this.isOpen) {
        style = {
          ...style,
          flex: '1 1 0',
        };
      }

      if (this.index > 0) {
        return {
          ...style,
          // borderTop: `1px solid ${this.appTheme.palette.neutral[100]}`,
        };
      }

      return style;
    },
    nameStyle() {
      return {
        ...this.defaultNameStyle,
        color: this.appTheme.palette.neutral[900],
        fontSize: '1.25rem',
        fontWeight: 500,
        // whiteSpace: 'nowrap',
        // overflow: 'hidden',
        // textOverflow: 'ellipsis',
        overflowWrap: 'break-word',
        hyphens: 'auto',
        /* Prefix for Safari */
        '-webkit-hyphens': 'auto',
        maxHeight: '300px',
        overflow: 'hidden',
      };
    },
    subNameStyle() {
      return {
        ...this.defaultNameStyle,
        color: this.appTheme.subtitleText,
        fontSize: '0.75rem',

        /* wrap whole text, break word */
        // overflowWrap: 'break-word',
        // hyphens: 'auto',
        // /* Prefix for Safari */
        // '-webkit-hyphens': 'auto',

        /* ellipsis on single line */
        // whiteSpace: 'nowrap',
        // overflow: 'hidden',
        // textOverflow: 'ellipsis',

        /* ellipsis with multiple lines */
        display: '-webkit-box',
        '-webkit-box-orient': 'vertical',
        '-webkit-line-clamp': 3,
        overflow: 'hidden',
      };
    },
    buttonStyle() {
      if (this.active) {
        return {
          ...this.defaultButtonStyle,
          background: this.appTheme.palette.neutral[100],
        };
      } if (this.hovering) {
        return {
          ...this.defaultButtonStyle,
          background: this.appTheme.palette.neutral[50],
        };
      }

      return this.defaultButtonStyle;
    },
    toggleStyle() {
      let transform = 'rotateZ(90deg)';

      if (this.isOpen) {
        transform = 'rotateZ(180deg)';
      }

      return {
        ...this.defaultToggleStyle,
        transform,
      };
    },
    messageContainerStyle() {
      const color = this.rgbWithOpacity(this.appTheme.colors.yellow, this.hoverOpacity);
      return {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        background: color,
        border: `1px solid ${color}`,
        borderRadius: '6px',
        color: this.appTheme.palette.neutral[900],
        minHeight: '50px',
        padding: '8px 16px',
        fontSize: '0.875rem',
      };
    },
    messageForAuth() {
      return 'Authentication required for this API.';
    },
    showMessage() {
      if (this.menu?.name !== 'InsertListMenu') return false;
      return !this.isAuthorized;
    },
    showAuthButton() {
      return this.showMessage && this.integrationsAvailable.includes(this.service);
    },
    vProps() {
      return {
        pageId: this.pageId,
        ...this.menu?.context,
      };
    },
    isAuthorized() {
      if (this.service == null) return true;
      if (this.service === 'customAPI') return true;
      if (['snowflake', 'datadog', 'zendesk', 'bigQuery', 'postgres', 'redshift', 'ups'].includes(this.service)) {
        const subtype = formSchema.subTypeFromSchemaID[this.service];
        return this.allData.filter((x) => x.pageSubtype === subtype).length > 0;
      }
      if (this.oauthConnections.includes(this.service)) return true;
      return false;
    },
    service() {
      if (this.vProps.displayId === 'snowflake' || this.vProps.displayId === 'bigQuery') return this.vProps.displayId;
      if (this.vProps.backButtonId === 'insert') return this.vProps.displayId;
      if (this.vProps.backButtonId == null) return null;
      return this.vProps.backButtonId;
    },
    allData() {
      return this.allComponents('data') ?? [];
    },
    datadogAPIConnections() {
      return this.allData.filter((x) => x.pageSubtype === 'datadog');
    },
    zendeskAPIConnections() {
      return this.allData.filter((x) => x.pageSubtype === 'zendesk');
    },
    snowflakeAPIConnections() {
      return this.allData.filter((x) => x.pageSubtype === 'snowflake');
    },
    bigQueryAPIConnections() {
      return this.allData.filter((x) => x.pageSubtype === 'bigQuery');
    },
    showPaneHeader() {
      return this.menu.name !== 'ConfigPane';
    },
    ...mapGetters('modernPages', ['pageObject']),
    ...mapGetters('modernPages', ['allComponents', 'configObject']),
    ...mapGetters('integrations', ['oauthConnections', 'validDataTypes', 'buttonsAvailable', 'integrationsAvailable']),
    ...mapGetters('user', ['userData']),
  },
  methods: {
    componentForMenu(menu) {
      const components = {
        // CommentHouse,
        InsertListMenu,
        InsertSchemaMenu,
        ConfigPane,
        AppConfigPane,
        PageConfigPane,
      };

      return components[menu.name];
    },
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
    async handleClickedBackButton(backButtonId) {
      // let row = insertMenu.getObjectById(backButtonId);
      // if (helpers.isObjectNullOrEmpty(row)) {
      //   row = customAPIForm.buildCustomAPIRowForConnection(this.pageObject(backButtonId));
      // }
      const row = await this.$store.dispatch('integrations/getObjectById', backButtonId);
      this.layout.pushStickyMenu({
        name: 'InsertListMenu',
        displayName: row.title,
        context: {
          ...row,
          hasBackButton: row.backButtonId != null,
          hasCloseButton: true,
          backButtonId: row.backButtonId,
          placeholder: 'Search blocks...',
          subtitle: row.subtitle,
          pageId: this.pageId,
          allRows: row.children,
          displayId: row.id,
        },
      }, this.side);
    },
    handleClickedCloseButton() {
      this.layout.popStickyMenu(this.side);
    },
    async setupAuth() {
      if (!this.showAuthButton) return;
      const button = this.getButtonFromId(this.service);
      await this.handleClickOnIntegrationButton(button);
    },
    getButtonFromId(id) {
      const idx = this.buttonsAvailable.map((b) => b.id).indexOf(id);
      if (idx === -1) return {};
      return this.buttonsAvailable[idx];
    },
    hasForm(buttonId) {
      const button = this.getButtonFromId(buttonId);
      return button.type === 'form';
    },
    async handleClickOnIntegrationButton(button) {
      const { id } = button;
      if (this.hasForm(id)) {
        // Show form
        this.showModal('Import', {
          buttonId: button.id,
          pageId: button?.pageId,
        }, false);
        return;
      }

      await this.connectService(id);
    },
    async connectService(service) {
      const response = await insertsAPI.getAuthorizeUrlForService({ service, state: helpers.guid(), userId: this.userData.userId });
      const url = response.data;
      console.log(url);
      window.open(url, '_blank').focus();
    },
  },
};
</script>
