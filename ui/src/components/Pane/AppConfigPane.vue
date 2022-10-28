<!-- eslint-disable max-len -->
<template>
  <div :style="containerStyle">
    <div :style="scrollerStyle">
      <div :style="sectionContainerStyle">
        <div
          :style="sectionStyle"
          v-for="section in configRows"
          :key="section"
        >
          <label :style="sectionTitleStyle">
            {{ section.title }}
          </label>
          <div :style="sectionInnerStyle">
            <div
              v-for="item in section.items"
              :key="item"
              :style="innerRowStyle"
            >
              <div :style="{ display: 'flex', gap: '4px', alignItems: 'center', justifyContent: 'space-between', width: '100%' }" v-if="item.type === 'keyValue'">
                <label >{{ item.label }}</label>
                <Popover :style="{ position: 'relative' }" v-if="item.id === 'background'">
                  <PopoverButton :style="{ background: appTheme.palette.neutral[0], padding: 0, height: '36px', width: '180px', marginLeft: 'auto', borderRadius: appTheme.borderRadius.large, border: 'none', fontSize: appTheme.fontSize.f4, display: 'flex', alignItems: 'center', gap: appTheme.spacing.s2 }">
                    <Button
                      alignment="flex-start"
                      :style="{ fontSize: appTheme.fontSize.f4, width: '100%', height: '36px', padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, paddingLeft: appTheme.spacing.s3, borderRadius: appTheme.borderRadius.large, border: `1px solid ${appTheme.palette.neutral[100]}`, }"
                    >
                      <template v-slot:content>
                        <div :style="{ display: 'flex', alignItems: 'center', gap: '8px' }">
                          <div :style="{ width: '20px', height: '20px', borderRadius: appTheme.borderRadius.large, background: appTheme.palette[item.selectedId.split(' ')[0]][item.selectedId.split(' ')[1]] }"></div>
                          <span>{{ `${item.selectedId.charAt(0).toUpperCase()}${item.selectedId.slice(1)}`}}</span>
                        </div>
                      </template>
                    </Button>
                  </PopoverButton>
                  <PopoverPanel :style="{ position: 'absolute', left: '-62%', transform: 'translateY(8px)', zIndex: 1, background: appTheme.palette.neutral[0], boxShadow: 'var(--shadow-elevation-medium)', border: `1px solid ${appTheme.palette.neutral[100]}`, borderRadius: appTheme.borderRadius.large }">
                    <ColorPicker :selectedId="item.selectedId" @selected-item-id="updateConfigFromDropdown($event, item)" :options="item.options" />
                  </PopoverPanel>
                </Popover>
                <div v-if="item.id === 'theme'" :style="{ width: '180px' }">
                  <StyledSelect
                    :items="item.options" :selectedId="item.selectedId" @selected-item-id="updateConfigFromDropdown($event, item); theme.changeTheme($event)"
                    :placeholder="'Select a theme'"
                  />
                </div>
              </div>
              <div :style="{ display: 'flex', gap: '8px', flexWrap: 'wrap' }" v-if="item.type === 'headerStyle'">
                <StackedButton
                  v-for="option in item.options"
                  :key="option.id"
                  :style="{ width: '124px', height: '80px', padding: '12px', cursor: 'pointer' }"
                  @click.stop="() => { item.selectedId = option.id; updateConfig(['config', item.id, 'selectedId'], option.id); }"
                  :isSelected="item.selectedId === option.id"
                  class="smooth"
                >
                  <template v-slot:top>
                    <div v-if="option.id === 'none'" :style="{ fontSize: '1rem' }">No header</div>
                    <div v-if="option.id === 'plainWithBorder'" :style="{ border: `2px solid ${appTheme.palette.neutral[900] }`, borderTopLeftRadius: '20px', borderTopRightRadius: '20px', borderBottom: null , width: '100%', height: '100%' }">
                      <div :style="{ borderBottom: `2px solid ${appTheme.palette.neutral[300] }`, height: '70%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 500 }">Header</div>
                    </div>
                    <div v-if="option.id === 'plainWithoutBorder'" :style="{ overflow: 'hidden', border: `2px solid ${appTheme.palette.neutral[900] }`, borderTopLeftRadius: '20px', borderTopRightRadius: '20px', borderBottom: null , width: '100%', height: '100%' }">
                      <div :style="{ height: '80%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 700 }"><div :style="{ transform: 'translate(-14px, 7px)' }">Header</div></div>
                    </div>
                    <div v-if="option.id === 'colored'" :style="{ overflow: 'hidden', border: `2px solid ${appTheme.palette.neutral[900] }`, borderTopLeftRadius: '20px', borderTopRightRadius: '20px', borderBottom: null , width: '100%', height: '100%' }">
                      <div :style="{ background: appTheme.palette.primary[500], height: '80%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 700, color: appTheme.palette.neutral[0] }"><div :style="{ transform: 'translate(-14px, 7px)' }">Header</div></div>
                    </div>
                  </template>
                  <template v-slot:content>
                    <span :style="{ color: appTheme.palette.neutral[300] }">{{ option.label }}</span>
                  </template>
                </StackedButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable no-param-reassign */
/* eslint-disable prefer-destructuring */
/* eslint-disable object-curly-newline */

import { ref, computed, inject } from 'vue';
import { cloneDeep } from 'lodash';

import { useAppStore } from '@/store/appStore';
import { useTableStore } from '@/store/tableStore';
import * as helpers from '@/helpers/commonFunctions';
import * as definitions from '@/logic/definitions/components';

import { Popover, PopoverButton, PopoverPanel } from '@headlessui/vue';

import Input from '@/components/Common/Input.vue';
import Icon from '@/components/Common/Icon.vue';
import Button from '@/components/Common/Button/Button.vue';
import StackedButton from '@/components/Common/Button/StackedButton.vue';

import ActionButtonEmbed from '@/components/Embeds/ActionButtonEmbed.vue';

import StyledComboBox from '@/components/Common/Dropdowns/StyledComboBox.vue';
import StyledSelect from '@/components/Common/Dropdowns/StyledSelect.vue';
import StyledMoreMenu from '@/components/Common/Dropdowns/StyledMoreMenu.vue';

import ColorPicker from '@/components/Common/Dropdowns/ColorPicker.vue';
import IconPicker from '@/components/Common/Dropdowns/IconPicker.vue';

// when defining the schema for component config
// decouple it from ui - the order in which sections appear in the ui shouldnt matter for the schema of the component config
// in fact, the schema shouldn't even have sections - it should be more granular - at the level of individual config row
// do not store options in the schema - options are likely to change
// basically, any thing that's likely to change or is purely a ui concern - should not be stored
// config schema shoul really be about the necessary things we need to store with this component - to be able to render it and re render it on page load

export default {
  setup() {
    const appStore = useAppStore();
    const tableStore = useTableStore();
    const selectedBlockId = inject('selectedBlockId');

    const theme = inject('theme');

    return { appStore, tableStore, selectedBlockId, theme };
  },
  props: {
    vProps: Object,
  },
  inject: ['appConfig'],
  data() {
    return {
      configRows: [],
    };
  },
  components: {
    // Input,
    Button,
    ColorPicker,
    Popover,
    PopoverButton,
    PopoverPanel,
    StyledSelect,
    StackedButton,
  },
  computed: {
    containerStyle() {
      return {
        width: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: '1',
        flexShrink: '1',
        minWidth: '180px',
        maxWidth: '360px',
        height: '100%',
        maxHeight: '100%',
        padding: `0px 0px ${this.appTheme.spacing.s1} 0px`,
      };
    },
    scrollerStyle() {
      return {
        flexGrow: '1',
        display: 'flex',
        flexDirection: 'column',
        maxHeight: '100%',
      };
    },
    sectionStyle() {
      return {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
        borderBottom: `1px solid ${this.appTheme.palette.neutral[100]}`,
        paddingLeft: this.appTheme.spacing.s4,
        paddingRight: this.appTheme.spacing.s4,
        paddingTop: this.appTheme.spacing.s4,
        paddingBottom: this.appTheme.spacing.s4,
      };
    },
    sectionTitleStyle() {
      return {
        alignSelf: 'flex-start',
        textTransform: 'uppercase',
        color: this.appTheme.palette.neutral[300],
        fontWeight: 500,
        fontSize: this.appTheme.fontSize.f3,
        marginBottom: this.appTheme.spacing.s4,
      };
    },
    sectionContainerStyle() {
      return {
        height: 'calc(100vh - 80px)',
        overflowX: 'visible',
        overflowY: 'auto',
        marginLeft: '-100px',
        paddingLeft: '100px',
      };
    },
    sectionInnerStyle() {
      return {
        display: 'flex',
        flexDirection: 'column',
        gap: this.appTheme.spacing.s2,
        alignItems: 'stretch',
      };
    },
    innerRowStyle() {
      return {
        display: 'flex',
        color: this.appTheme.palette.neutral[900],
        fontSize: this.appTheme.fontSize.f3,
        alignItems: 'center',
      };
    },
    configRowsCore() {
      return this.appConfig.state.configs.app?.configPaneSkaffold ?? [];
    },
  },
  methods: {
    constructConfigRows(storedConfig) {
      const result = cloneDeep(this.configRowsCore);
      result.forEach((section) => {
        section.items.forEach((item, index) => {
          if (item.id in storedConfig) {
            let options = [];
            options = cloneDeep(this.appConfig.state.options[item.id] ?? []);
            section.items[index] = { ...item, ...storedConfig[item.id], options };
          }
        });
      });
      return result;
    },
    updateConfig(keyPath, value) {
      this.appStore.updateProps(this.vProps.pageId, { keyPath, value });
    },
    updateConfigFromDropdown(event, item) {
      item.selectedId = event;
      this.updateConfig(['config', item.id, 'selectedId'], event);
    },
  },
  mounted() {
    const storedConfig = this.appStore.config(this.vProps.pageId);
    this.configRows = this.constructConfigRows(storedConfig);
  },
};
</script>

<style scoped>
</style>
