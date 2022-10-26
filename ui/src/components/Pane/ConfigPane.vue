<!-- eslint-disable max-len -->
<template>
  <div :style="containerStyle">
    <div :style="scrollerStyle">
      <div :style="sectionZeroStyle">
        <div :style="inputContainerstyle">
          <Input
            :focused="focusIndex === -1"
            :placeholder="'Add block title'"
            v-model="title"
            @keydown.up.prevent
            @click="focusIndex = -1"
            @did-blur="showTitleInput = false"
            @did-enter="showTitleInput = false"
            tabindex="-1"
            :style="{ height: '28px' }"
            v-if="showTitleInput"
          />
          <Button :title="title" :alignment="'flex-start'" @click="showTitleInput = true" :style="{ width: '100%' }" v-else />
          <StyledMoreMenu :items="moreMenuItems" @selected-item-id="handleMoreMenuAction($event)" />
        </div>
      </div>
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
              <div v-if="item.type === 'icons'" :style="{ width: '100%' }">
                <Popover :style="{ position: 'relative', width: '100%' }">
                  <PopoverButton :style="{ padding: 0, background: appTheme.palette.neutral[0], height: '36px', width: '100%', marginLeft: 'auto', borderRadius: appTheme.borderRadius.large, border: `none`, fontSize: appTheme.fontSize.f4, display: 'flex', alignItems: 'center', gap: appTheme.spacing.s2, cursor: 'pointer' }"
                  >
                    <div v-if="item.selectedId" :style="{ width: '100%' }">
                      <Button
                        v-if="item.selectedId.includes('Icon')"
                        :leftIcon="{ icon: item.selectedId, isFromLibrary: true, vProps: { height: 20, width: 20 } }"
                        :title="blockConfig.getIconRepresentationFromId(item.selectedId)"
                        :alignment="'flex-start'"
                        :style="{ width: '100%', height: '36px', padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, paddingLeft: appTheme.spacing.s3, borderRadius: appTheme.borderRadius.large, border: `1px solid ${appTheme.palette.neutral[100]}`, }"
                      />
                      <Button
                        v-else
                        :leftIcon="{ icon: blockConfig.getEmojiValueFromId(item.selectedId), isEmoji: true, vProps: { height: 20, width: 20 } }"
                        :title="blockConfig.getEmojiRepresentationFromId(item.selectedId)"
                        :alignment="'flex-start'"
                        :style="{ width: '100%', height: '36px', padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, paddingLeft: appTheme.spacing.s3, borderRadius: appTheme.borderRadius.large, border: `1px solid ${appTheme.palette.neutral[100]}`, }"
                      />
                    </div>
                    <Button
                      v-else
                      :alignment="'flex-start'"
                      :style="{ fontSize: appTheme.fontSize.f4, width: '100%', height: '36px', padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, paddingLeft: appTheme.spacing.s3, borderRadius: appTheme.borderRadius.large, border: `1px solid ${appTheme.palette.neutral[100]}`, }"
                    >
                      <template v-slot:content>
                        <div :style="{ color: appTheme.palette.neutral[300] }">Select an icon</div>
                      </template>
                    </Button>
                  </PopoverButton>
                  <PopoverPanel :style="{ position: 'absolute', left: '-35%', transform: 'translateY(8px)', zIndex: 1, background: appTheme.palette.neutral[0], boxShadow: 'var(--shadow-elevation-medium)', border: `1px solid ${appTheme.palette.neutral[100]}`, borderRadius: appTheme.borderRadius.large }">
                    <IconPicker :selectedId="item.selectedId" @selected-item-id="updateConfigFromDropdown($event, item)" />
                  </PopoverPanel>
                </Popover>
              </div>
              <div :style="{ display: 'flex', gap: '4px', alignItems: 'center', justifyContent: 'space-between', width: '100%' }" v-if="item.type === 'keyValue'">
                <label >{{ item.label }}</label>
                <Input
                  :style="{ height: '36px', width: '180px', marginLeft: 'auto', }"
                  :placeholder="'Add block content'"
                  :modelValue="item.value"
                  @update:modelValue="newValue => { item.value = newValue; updateConfig(['config', item.id, 'value'], newValue) }"
                  v-if="!('selectedId' in item) && item.valueType !== 'range'"
                />
                <Input
                  :style="{ height: '36px', width: '180px', marginLeft: 'auto', }"
                  :placeholder="'Add number'"
                  :inputType="'range'"
                  :constraints="{ ...item.constraints }"
                  :modelValue="item.value ?? item.constraints?.min ?? 0"
                  :isTransparent="true"
                  @update:modelValue="newValue => { item.value = newValue; updateConfig(['config', item.id, 'value'], newValue) }"
                  v-if="!('selectedId' in item) && item.valueType === 'range'"
                />
                <div v-if="item.id === 'orientation'" :style="{ display: 'flex', gap: '8px' }">
                  <StackedButton
                    v-for="option in item.options"
                    :key="option.id"
                    :style="{ width: '80px', height: '64px', padding: '8px', paddingTop: '12px', borderRadius: '8px', cursor: 'pointer' }"
                    @click.stop="() => { item.selectedId = option.id; updateConfig(['config', item.id, 'selectedId'], option.id); }"
                    :isSelected="item.selectedId === option.id"
                    class="smooth"
                  >
                    <template v-slot:top>
                      <Icon :vProps="{ height: 24, width: 24 }" :src="assetUrl(option.icon)" />
                    </template>
                    <template v-slot:content>
                      <span :style="{ color: appTheme.palette.neutral[300], marginTop: '4px' }">{{ option.label }}</span>
                    </template>
                  </StackedButton>
                </div>
                <Popover :style="{ position: 'relative' }" v-else-if="item.id === 'background'">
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
                <div :style="{ width: '180px' }" v-else-if="'selectedId' in item && item.options != null">
                  <StyledSelect
                    :items="item.options" :selectedId="item.selectedId" @selected-item-id="updateConfigFromDropdown($event, item)"
                    :placeholder="'Select a value'"
                  />
                </div>
              </div>
              <div :style="{ display: 'flex', gap: '8px' }" v-if="item.type === 'borderRadius'">
                <StackedButton
                  v-for="option in item.options"
                  :key="option.id"
                  :style="{ width: '80px', height: '64px', padding: '8px', paddingTop: '12px', borderRadius: '8px', cursor: 'pointer' }"
                  @click.stop="() => { item.selectedId = option.id; updateConfig(['config', item.id, 'selectedId'], option.id); }"
                  :isSelected="item.selectedId === option.id"
                  class="smooth"
                >
                  <template v-slot:top>
                    <div :style="{ width: '24px', height: '24px', borderLeft: `2px solid ${item.selectedId === option.id ? appTheme.palette.primary[500] : appTheme.palette.neutral[900]}`, borderTop: `2px solid ${item.selectedId === option.id ? appTheme.palette.primary[500] : appTheme.palette.neutral[900]}`, borderTopLeftRadius: option.value, marginBottom: '4px' }"></div>
                  </template>
                  <template v-slot:content>
                    <span :style="{ color: appTheme.palette.neutral[300] }">{{ option.label }}</span>
                  </template>
                </StackedButton>
              </div>
              <div :style="{ display: 'flex', gap: '8px', flexWrap: 'wrap' }" v-if="item.type === 'tableViewSwitcher'">
                <StackedButton
                  v-for="option in item.options"
                  :key="option.id"
                  :style="{ width: '80px', height: '64px', padding: '8px', paddingTop: '12px', borderRadius: '8px', cursor: 'pointer' }"
                  @click.stop="() => { item.selectedId = option.id; updateConfig(['config', item.id, 'selectedId'], option.id); updatePageSubtype(option.value) }"
                  :isSelected="item.selectedId === option.id"
                  class="smooth"
                >
                  <template v-slot:top>
                    <Icon :src="assetUrl(option.icon)" :vProps="{ stroke: item.selectedId === option.id ? appTheme.palette.primary[500] : null }"  :isFromLibrary="false" :style="{ marginBottom: '4px' }" />
                  </template>
                  <template v-slot:content>
                    <span :style="{ color: appTheme.palette.neutral[300] }">{{ option.label }}</span>
                  </template>
                </StackedButton>
              </div>
              <div :style="{ display: 'flex', gap: '8px', }" v-if="item.type === 'buttonStates'">
                <StackedButton
                  v-for="option in item.options"
                  :key="option.id"
                  :style="{ width: '80px', height: '64px', padding: '8px', paddingTop: '12px', borderRadius: '8px', cursor: 'pointer' }"
                  @click.stop="() => { item.selectedId = option.id; updateConfig(['config', item.id, 'selectedId'], option.id); }"
                  :isSelected="item.selectedId === option.id"
                  class="smooth"
                >
                  <template v-slot:top>
                    <ActionButtonEmbed :isUsedOutsideOfApp="true" :fill="option.value" :fontSize="appTheme.fontSize.f4" :title="'Abc'" :style="{ height: '24px', marginBottom: '4px'  }" />
                  </template>
                  <template v-slot:content>
                    <span :style="{ color: appTheme.palette.neutral[300] }">{{ option.label }}</span>
                  </template>
                </StackedButton>
              </div>
              <div v-if="item.type === 'actions'" :style="{ width: '100%' }">
                <StyledSelect
                  :items="item.options" :selectedId="item.selectedId" @selected-item-id="updateConfigFromDropdown($event, item)"
                  :placeholder="'Select an action'"
                />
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

import { useBlockStore } from '@/store/blockStore';
import { useTableStore } from '@/store/tableStore';
import * as helpers from '@/helpers/commonFunctions';
import * as definitions from '@/logic/definitions/components';

import { Popover, PopoverButton, PopoverPanel } from '@headlessui/vue';

import Input from '@/components/Common/Input.vue';
import Icon from '@/components/Common/Icon.vue';
import Button from '@/components/Common/Button/Button.vue';
import StackedButton from '@/components/Common/Button/StackedButton.vue';

import ActionButtonEmbed from '@/components/Embeds/ActionButtonEmbed.vue';
import moreIcon from '@/assets/icons/icon-more.svg';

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
    const blockStore = useBlockStore();
    const tableStore = useTableStore();
    const selectedBlockId = inject('selectedBlockId');
    const images = import.meta.globEager('@/assets/icons/*.svg', { as: 'url' });
    const assetUrl = (name) => images[Object.keys(images).find((path) => path.endsWith(name))];
    return { blockStore, tableStore, selectedBlockId, assetUrl };
  },
  props: {
    vProps: Object,
  },
  inject: ['blockConfig'],
  data() {
    return {
      showTitleInput: false,
      focusIndex: -1,
      title: '',
      moreIcon,
      configRows: [],
    };
  },
  components: {
    Input,
    Icon,
    Button,
    ActionButtonEmbed,
    // StyledComboBox,
    StackedButton,
    ColorPicker,
    IconPicker,
    Popover,
    PopoverButton,
    PopoverPanel,
    StyledSelect,
    StyledMoreMenu,
  },
  computed: {
    containerStyle() {
      return {
        width: '100%',
        position: 'relative',
        // overflow: 'hidden',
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
        // overflow: 'hidden auto',
        display: 'flex',
        flexDirection: 'column',
        maxHeight: '100%',
      };
    },
    sectionZeroStyle() {
      return {
        padding: `${this.appTheme.spacing.s2} ${this.appTheme.spacing.s4}`,
        paddingLeft: this.appTheme.spacing.s2,
        borderBottom: `1px solid ${this.appTheme.palette.neutral[100]}`,
      };
    },
    inputContainerstyle() {
      return {
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.2',
        width: 'calc(100%)',
        userSelect: 'none',
        minHeight: '28px',
        fontSize: '0.875rem',
        flex: '1 1 auto',
        gap: this.appTheme.spacing.s3,
      };
    },
    sectionStyle() {
      return {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
        // gap: this.appTheme.spacing.s2,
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
        height: 'calc(100vh - 90px)',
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
      return this.blockConfig.state.configs[this.keyToUse]?.configPaneSkaffold ?? [];
    },
    moreMenuItems() {
      return [
        {
          id: 'delete',
          icon: 'icon-trash.svg',
          name: 'Delete',
        },
      ];
    },
    isActionButton() {
      return definitions.isActionButton(this.blockStore.page(this.vProps.blockId));
    },
    keyToUse() {
      return this.blockStore.page(this.vProps.blockId)?.pageSubtype;
    },
  },
  methods: {
    constructConfigRows(storedConfig) {
      const result = cloneDeep(this.configRowsCore);
      result.forEach((section) => {
        section.items.forEach((item, index) => {
          if (item.id in storedConfig) {
            let options = [];
            if ('dataId' in item) {
              options = cloneDeep(this.tableStore.columnOptions(item.dataId ?? 'users', !(item.isRequired)));
            } else {
              options = cloneDeep(this.blockConfig.state.options[item.id] ?? []);
            }
            section.items[index] = { ...item, ...storedConfig[item.id], options };

            // make sure required fields are not empty - TODO - need to think this through - and this should perhaps happen when component is created
            if ('selectedId' in section.items[index] && section.items[index].selectedId == null && section.items[index].isRequired) {
              this.updateConfigFromDropdown(section.items[index]?.options[0]?.id, section.items[index]);
            }
          }
        });
      });
      return result;
    },
    // TODO - debounce this function
    updateConfig(keyPath, value) {
      this.blockStore.updateProps(this.vProps.blockId, { keyPath, value });
    },
    updateConfigFromDropdown(event, item) {
      item.selectedId = event;
      this.updateConfig(['config', item.id, 'selectedId'], event);
    },
    updateTitle() {
      this.blockStore.updateTitle(this.vProps.blockId, this.title);
    },
    updatePageSubtype(type) {
      this.blockStore.updatePageSubtype(this.vProps.blockId, type);
      const storedConfig = this.blockStore.config(this.vProps.blockId);
      this.configRows = this.constructConfigRows(storedConfig);
    },
    handleMoreMenuAction(actionId) {
      if (actionId === 'delete') {
        this.selectedBlockId = null;
        this.blockStore.deletePage(this.vProps.blockId);
      }
    },
  },
  watch: {
    title() {
      this.updateTitle();
    },
  },
  mounted() {
    this.title = this.blockStore.title(this.vProps.blockId);
    const storedConfig = this.blockStore.config(this.vProps.blockId);
    this.configRows = this.constructConfigRows(storedConfig);
  },
};
</script>

<style scoped>
</style>
