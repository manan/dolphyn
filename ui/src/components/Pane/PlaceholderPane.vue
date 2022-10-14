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
                <Input
                  :style="{ height: '36px', width: '180px', marginLeft: 'auto', }"
                  :placeholder="'Add block content'"
                  :modelValue="item.value"
                  @update:modelValue="newValue => { item.value = newValue; updateConfig(['config', item.id, 'value'], newValue) }"
                  v-if="!('selectedId' in item)"
                />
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
                  <PopoverPanel :style="{ position: 'absolute', left: '-50%', transform: 'translateY(8px)', zIndex: 1, background: appTheme.palette.neutral[0], boxShadow: 'var(--shadow-elevation-medium)', border: `1px solid ${appTheme.palette.neutral[100]}`, borderRadius: appTheme.borderRadius.large }">
                    <ColorPicker :selectedId="item.selectedId" @selected-item-id="updateConfigFromDropdown($event, item)" />
                  </PopoverPanel>
                </Popover>
                <div :style="{ width: '180px' }" v-if="item.id.startsWith('content') && 'selectedId' in item">
                  <StyledSelect
                    :items="item.options" :selectedId="item.selectedId" @selected-item-id="updateConfigFromDropdown($event, item)"
                    :placeholder="'Select a value'"
                  />
                </div>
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
    return { blockStore, tableStore, selectedBlockId };
  },
  props: {
    vProps: Object,
  },
  inject: ['blockConfig'],
  data() {
    return {
      configRows: [],
    };
  },
  components: {
    Input,
    Button,
    ColorPicker,
    Popover,
    PopoverButton,
    PopoverPanel,
    StyledSelect,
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
  },
  mounted() {
    const storedConfig = this.blockStore.config(this.vProps.blockId);
    this.configRows = this.constructConfigRows(storedConfig);
  },
};
</script>

<style scoped>
</style>
