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
          v-for="section in sections"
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
              <Input
                :style="{ height: '36px', width: '100%' }"
                :placeholder="'Select an icon'"
                v-if="item.type === 'icon'"
              />
              <div :style="{ display: 'flex', gap: '4px', alignItems: 'center', justifyContent: 'space-between', width: '100%' }" v-if="item.type === 'keyValue'">
                <label >{{ item.key }}</label>
                <Input
                  :style="{ height: '36px', width: '180px', marginLeft: 'auto', }"
                  :placeholder="'Approve'"
                />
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
                <!-- <Combobox v-model="selectedAction" as="div" :style="{ height: '36px', width: '100%' }">
                  <div :style="{ position: 'relative', width: '100%'}">
                    <ComboboxInput
                      @change="actionQuery = $event.target.value"
                      :displayValue="(action) => action.name"
                      :style="{ height: '36px', width: '100%', borderRadius: appTheme.borderRadius.large, border: `1px solid ${appTheme.palette.neutral[100]}`, padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, fontSize: appTheme.fontSize.f4  }"
                    />
                    <ComboboxButton
                      :style="{ position: 'absolute', right: '8px', top: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingRight: appTheme.spacing.s1, borderRadius: appTheme.borderRadius.large, border: 'none', background: appTheme.palette.neutral[0], cursor: 'default' }"
                    >
                      <Icon :src="downIcon" :style="{ transform: 'translate(0px, -3px)'}" :isSecondary="true" />
                    </ComboboxButton>
                  </div>
                  <ComboboxOptions as="div" :style="{ background: appTheme.palette.neutral[0], borderRadius: appTheme.borderRadius.large, padding: `${appTheme.spacing.s1} 0`, marginTop: appTheme.spacing.s1, boxShadow: 'var(--shadow-elevation-medium)', border: `1px solid ${appTheme.palette.neutral[100]}` }">
                    <ComboboxOption
                      v-for="action in filteredActions"
                      :key="action.id"
                      :value="action"
                      as="template"
                      v-slot="{ active }"
                    >
                      <div :style="{ height: '36px', width: '100%', padding: `${appTheme.spacing.s2} ${appTheme.spacing.s3}`, fontSize: appTheme.fontSize.f4, background: active ? appTheme.palette.neutral[100] : appTheme.palette.neutral[0], cursor: 'default' }">
                        {{ action.name }}
                      </div>
                    </ComboboxOption>
                  </ComboboxOptions>
                </Combobox> -->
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
import {
  Combobox,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
  ComboboxButton,
} from '@headlessui/vue';

import Input from '@/components/Common/Input.vue';
import Button from '@/components/Common/Button/Button.vue';
import ActionButtonEmbed from '@/components/Embeds/ActionButtonEmbed.vue';
import Icon from '@/components/common/Icon.vue';
import moreIcon from '@/assets/icons/icon-more.svg';
import downIcon from '@/assets/icons/icon-chevron-down.svg';

import StyledComboBox from '@/components/Common/Dropdowns/StyledComboBox.vue';

export default {
  setup() {
    const actions = [
      {
        id: 'confetti',
        name: 'Confetti',
      },
      {
        id: 'more confetti',
        name: 'More Confetti',
      },
    ];
    const selectedAction = ref(actions[0]);
    const actionQuery = ref('');
    const filteredActions = computed(() => {
      if (actionQuery.value === '') return actions;
      return actions.filter((action) => action.name.toLowerCase().includes(actionQuery.value.toLowerCase()));
    });
    return { actionQuery, filteredActions, selectedAction };
  },
  data() {
    return {
      focusIndex: -1,
      title: 'simple',
      sections: [
        {
          title: 'Basic',
          items: [
            {
              type: 'keyValue',
              key: 'Text',
              value: 'ok',
            },
            {
              type: 'keyValue',
              key: 'Background',
              value: 'not ok',
            },
          ],
        },
        {
          title: 'Icon',
          items: [
            {
              type: 'icon',
              key: 'Text',
              value: 'ok',
            },
          ],
        },
        {
          title: 'Border Radius',
          items: [
            {
              type: 'borderRadius',
              key: 'borderRadius',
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
              key: 'buttonStates',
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
              key: 'actions',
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
      ],
      moreIcon,
      downIcon,
    };
  },
  components: {
    Input,
    Button,
    // Icon,
    ActionButtonEmbed,
    // Combobox,
    // ComboboxInput,
    // ComboboxOptions,
    // ComboboxOption,
    // ComboboxButton,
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
  },
  methods: {},
};
</script>

<style scoped>

</style>
