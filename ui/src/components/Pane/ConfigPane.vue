<!-- eslint-disable max-len -->
<template>
  <div :style="containerStyle">
    <div :style="scrollerStyle">
      <div :style="sectionZeroStyle">
        <div :style="inputContainerstyle">
          <Input
            :focused="focusIndex === -1"
            :placeholder="'Search items'"
            v-model="title"
            :hasCloseButton="true"
            :clearInputOnEscape="true"
            @keydown.up.prevent
            @click="focusIndex = -1"
            tabindex="-1"
            :style="{ height: '28px' }"
          />
          <Button
            :leftIcon="{ icon: moreIcon, iconSize: '14px', vProps: { stroke: appTheme.palette.neutral[900] } }"
            :style="{ width: '28px', height: '28px' }"
          />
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
                <StyledComboBox :items="item.options" :selectedId="item.selectedId" @selected-item-id="item.selectedId = $event" />
              </div>
              <div :style="{ display: 'flex', gap: '4px', alignItems: 'center', justifyContent: 'space-between', width: '100%' }" v-if="item.type === 'keyValue'">
                <label >{{ item.label }}</label>
                <Input
                  :style="{ height: '36px', width: '180px', marginLeft: 'auto', }"
                  :placeholder="'Approve'"
                  v-model="item.value"
                  v-if="item.valueType === 'string'"
                />
                <StyledComboBox
                :style="{ height: '36px', width: '180px', marginLeft: 'auto', }"
                v-if="item.valueType === 'colors'" :items="item.options" :selectedId="item.selectedId" @selected-item-id="item.selectedId = $event" />
              </div>
              <div :style="{ display: 'flex', gap: '8px' }" v-if="item.type === 'borderRadius'">
                <div
                  v-for="option in item.options"
                  :key="option.id"
                  :style="{ width: '80px', height: '64px', padding: '8px', paddingTop: '12px', borderRadius: '8px', background: item.selectedId === option.id ? appTheme.palette.neutral[50] : appTheme.mainBackground, display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'default' }"
                  @click.stop="item.selectedId = option.id"
                >
                  <div :style="{ width: '24px', height: '24px', borderLeft: `2px solid ${item.selectedId === option.id ? appTheme.palette.primary[500] : appTheme.palette.neutral[900]}`, borderTop: `2px solid ${item.selectedId === option.id ? appTheme.palette.primary[500] : appTheme.palette.neutral[900]}`, borderTopLeftRadius: option.value, marginBottom: '4px' }"></div>
                  <span :style="{ color: appTheme.palette.neutral[300] }">{{ option.label }}</span>
                </div>
              </div>
              <div :style="{ display: 'flex', gap: '8px', }" v-if="item.type === 'buttonStates'">
                <div
                  v-for="option in item.options"
                  :key="option.id"
                  :style="{ width: '80px', height: '64px', padding: '8px', paddingTop: '12px', borderRadius: '8px', background: item.selectedId === option.id ? appTheme.palette.neutral[50] : appTheme.mainBackground, display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'default' }"
                  @click.stop="item.selectedId = option.id"
                >
                  <ActionButtonEmbed :fill="option.value" :title="'Abc'" :style="{ height: '24px', marginBottom: '4px', fontSize: appTheme.fontSize.f4  }" />
                  <span :style="{ color: appTheme.palette.neutral[300] }">{{ option.label }}</span>
                </div>
              </div>
              <div v-if="item.type === 'actions'" :style="{ width: '100%' }">
                <StyledComboBox :items="item.options" :selectedId="item.selectedId" @selected-item-id="item.selectedId = $event" />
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
import { ref, computed } from 'vue';

import { useBlockStore } from '@/store/blockStore';

import Input from '@/components/Common/Input.vue';
import Button from '@/components/Common/Button/Button.vue';
import ActionButtonEmbed from '@/components/Embeds/ActionButtonEmbed.vue';
import moreIcon from '@/assets/icons/icon-more.svg';

import StyledComboBox from '@/components/Common/Dropdowns/StyledComboBox.vue';

// when defining the schema for component config
// decouple it from ui - the order in which sections appear in the ui shouldnt matter for the schema of the component config
// in fact, the schema shouldn't even have sections - it should be more granular - at the level of individual config row
// do not store options in the schema - options are likely to change
// basically, any thing that's likely to change or is purely a ui concern - should not be stored
// config schema shoul really be about the necessary things we need to store with this component - to be able to render it and re render it on page load

export default {
  setup() {
    const blockStore = useBlockStore();
    return { blockStore };
  },
  props: {
    pageId: String,
    blockId: String,
  },
  inject: ['blockConfig'],
  data() {
    return {
      focusIndex: -1,
      title: 'simple',
      moreIcon,
    };
  },
  components: {
    Input,
    Button,
    ActionButtonEmbed,
    StyledComboBox,
  },
  computed: {
    containerStyle() {
      return {
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: '1',
        flexShrink: '1',
        minWidth: '180px',
        maxWidth: '360px',
        height: '100%',
        maxHeight: '100%',
        padding: `${this.appTheme.spacing.s1} 0px`,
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
        paddingLeft: this.appTheme.spacing.s4,
        paddingRight: this.appTheme.spacing.s4,
        paddingTop: this.appTheme.spacing.s4,
        paddingBottom: this.appTheme.spacing.s4,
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
        gap: this.appTheme.spacing.s4,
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
    configRows() {
      return [
        {
          title: 'Basic',
          items: [
            {
              type: 'keyValue',
              label: 'Text',
              id: 'content',
              value: 'ok',
              valueType: 'string',
            },
            {
              type: 'keyValue',
              label: 'Background',
              id: 'background',
              value: null,
              valueType: 'colors',
              selectedId: 'primary 500',
              options: Object.keys(this.appTheme.palette.primary).map((id) => ({ id: `primary ${id}`, name: `Primary ${id}` })),
            },
          ],
        },
        {
          title: 'Icon',
          items: [
            {
              type: 'icons',
              id: 'icons',
              value: null,
              selectedId: '',
              options: [
                {
                  id: 'plus',
                  name: 'Plus',
                  value: 'icon-plus.svg',
                },
                {
                  id: 'check',
                  name: 'Check',
                  value: 'icon-check.svg',
                },
              ],
            },
          ],
        },
        {
          title: 'Border Radius',
          items: [
            {
              type: 'borderRadius',
              id: 'borderRadius',
              value: null,
              selectedId: 'friendly',
              options: [
                {
                  id: 'friendly',
                  label: 'Friendly',
                  value: '4px',
                },
                {
                  id: 'playful',
                  label: 'Playful',
                  value: '8px',
                },
                {
                  id: 'bubble',
                  label: 'Bubble',
                  value: '50%',
                },
              ],
            },
          ],
        },
        {
          title: 'Display',
          items: [
            {
              type: 'buttonStates',
              id: 'buttonStates',
              value: null,
              selectedId: 'filled',
              options: [
                {
                  id: 'filled',
                  label: 'Filled',
                  value: 'solid',
                },
                {
                  id: 'bordered',
                  label: 'Bordered',
                  value: 'outline',
                },
                {
                  id: 'clear',
                  label: 'Clear',
                  value: 'clear',
                },
              ],
            },
          ],
        },
        {
          title: 'Action',
          items: [
            {
              type: 'actions',
              id: 'actions',
              value: null,
              selectedId: 'confetti',
              options: [
                {
                  id: 'confetti',
                  name: 'Confetti',
                },
                {
                  id: 'more confetti',
                  name: 'More Confetti',
                },
              ],
            },
          ],
        },
      ];
    },
  },
  methods: {},
};
</script>

<style scoped>

</style>
