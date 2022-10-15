<template>
  <div :style="containerStyle">
    <div :style="xerContainerStyle">
      <div :style="{ display: 'flex', gap: '16px', alignItems: 'center' }">
        <div
          :style="titleStyle"
          :contenteditable="hasEditPermissions"
          spellcheck="false"
          placeholder="Untitled"
          ref="title"
          @blur="updateTitle"
          @keydown.enter.prevent="updateTitle"
          @click.stop=""
          v-if="true"
        >
          {{ title }}
        </div>
      </div>
      <div :style="headerStyle">
        <div :style="{ display: 'flex', gap: '8px', alignItems: 'end' }">
          <Select
            :selectedOption="value"
            :options="options"
            :defaultOption="defaultOption"
            @selected-option="handleValueChange($event)"
            v-if="isDropdown"
          />
          <Input
            placeholder="Enter text"
            v-model="textValue"
            @did-enter="handleTextValueChange($event)"
            v-if="isText"
          />
          <Slider
            :min="inputParameter?.minValue ?? 0"
            :max="inputParameter?.maxValue ?? 10"
            :step="inputParameter?.stepValue ?? 1"
            v-model="numericValue"
            v-if="isNumeric"
          />
          <PageMetaValueItem
            :meta="meta"
            @mouseup.stop="editValueForMultiSelect($event)"
            v-if="isMultiSelect"
          />
          <div
            :style="fileUploadStyle"
            v-if="isFileUpload"
          >
            <ConnectionValue
              :connection="fileConnection"
              @click.stop="uploadFile($event)"
              :key="value.id"
            />
          </div>
          <Button
            :leftIcon="{
              icon: settingsIcon,
            }"
            :hasBorder="true"
            :style="{ height: '32px' }"
            height="32px"
            @click.stop="showSettings($event)"
            v-if="(isDropdown || isNumeric || isMultiSelect) && !isParentInPresentationMode"
          />
        </div>
      </div>
      <div :style="variableStyle" v-if="!isParentInPresentationMode">
        <Button :leftIcon="{ icon: variableOutputIcon }" />
        <span :style="dfStyle">{{variable}}</span>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */

import { mapGetters } from 'vuex';
import { isEqual, cloneDeep } from 'lodash';

import * as helpers from '@/helpers/commonFunctions';
import * as constants from '@/utilities/constants';

import Button from '@/components/Common/Button/Button.vue';

import Select from '@/components/Common/Select/Select.vue';
import Input from '@/components/Common/Input.vue';
import Slider from '@/components/Common/Slider.vue';

import PageMetaValueItem from '@/components/Embeds/Meta/PageMetaValueItem.vue';
import ConnectionValue from '@/components/Embeds/Meta/ConnectionValue.vue';

import * as directives from '@/helpers/directives';
import * as definitions from '@/logic/definitions/components';

import variableOutputIcon from '@/assets/icons/icon-variable-output.svg';
import settingsIcon from '@/assets/icons/icon-settings.svg';

export default {
  name: 'InputParameterEmbed',
  inject: ['global'],
  components: {
    Button,
    Select,
    Input,
    Slider,
    PageMetaValueItem,
    ConnectionValue,
  },
  directives: {
    'click-outside': directives.clickOutside,
  },
  props: {
    id: String,
    runId: {
      type: Boolean,
    },
  },
  data() {
    return {
      title: '',
      textValue: '',
      numericValue: 0,
      timeoutId: null,
      xerContainerStyle: {
        minHeight: '30px',
        flexShrink: '0',
        padding: '4px',
      },
      headerStyle: {
        display: 'flex',
        alignItems: 'center',
        height: '36px',
        fontFamily: 'Inter',
        paddingBottom: '2px',
        justifyContent: 'space-between',
        marginTop: '4px',
      },
      defaultCellContainerStyle: {
        width: '100%',
        maxWidth: '100%',
        padding: '4px',
        minHeight: '30px',
        margin: '0 auto',
        borderRadius: '4px',
        position: 'relative',
        fontSize: '0.875rem',
      },
      iconStyle: {
        height: '14px',
        width: '14px',
      },
      defaultDfStyle: {
        fontFamily: 'DejaVuSansMono',
        borderRadius: '6px',
        fontSize: '0.750rem',
        padding: '2px 4px',
      },
      variableOutputIcon,
      settingsIcon,
    };
  },
  computed: {
    // isInApp() {
    //   return this.$route.path.startsWith('/apps');
    // },
    canEditOutputs() {
      return this.permissions.outputs.edit && !this.hasRunId;
    },
    canEditCode() {
      return this.permissions.code.edit && !this.hasRunId;
    },
    canEditEmbed() {
      return this.permissions.embeds.edit && !this.hasRunId;
    },
    hasRunId() {
      return this.runId != null;
    },
    page() {
      return this.pageObject(this.pageId, this.runId);
    },
    variable() {
      if (this.title === '') return 'untitled';
      return helpers.urlify(this.title).toLowerCase();
    },
    pageId() {
      return this.id;
    },
    inputParameter() {
      return this.page?.properties?.outputs?.inputParameter ?? {};
    },
    value() {
      return this.inputParameter?.value ?? {};
    },
    multiValues() {
      return this.inputParameter?.multiValues ?? [];
    },
    options() {
      return this.inputParameter?.options ?? [];
    },
    parameterId() {
      return this.inputParameter?.parameterId ?? 'dropdown';
    },
    defaultOption() {
      return this.options[0];
    },
    hasEditPermissions() {
      return this.canEditEmbed;
    },
    inputParameterOptions() {
      return [
        { text: 'Text', id: 'text', type: 'string' },
        { text: 'Dropdown', id: 'dropdown', type: 'string' },
        { text: 'Numeric', id: 'numeric', type: 'number' },
        // { text: 'Date', id: 'date', type: 'date' },
        { text: 'MultiSelect', id: 'multiselect', type: 'array' },
        { text: 'File Upload', id: 'fileupload', type: 'file' },
      ];
    },
    selectedInputParameter() {
      return this.inputParameterOptions.filter((x) => x.id === this.parameterId)[0];
    },
    isDropdown() {
      return definitions.isInputDropdown(this.page);
    },
    isText() {
      return definitions.isInputText(this.page);
    },
    isNumeric() {
      return definitions.isInputNumeric(this.page);
    },
    isMultiSelect() {
      return definitions.isInputMultiSelect(this.page);
    },
    isFileUpload() {
      return definitions.isInputFileUpload(this.page);
    },
    fileConnection() {
      return {
        value: this.value?.text ?? '',
        type: constants.DATA_CONFIG_TYPE_FILE_UPLOAD,
        placeholder: 'Upload a file',
        isEditable: true,
      };
    },
    isParentInPresentationMode() {
      return this.parentPage?.properties?.outputs?.presentationMode === true;
    },
    parentPage() {
      return this.pageObject(this.pageObject(this.pageId)?.parentId) ?? {};
    },
    parentId() {
      return this.pageObject(this.pageId)?.parentId;
    },
    meta() {
      return {
        type: constants.PROPERTY_TYPE_MULTI_SELECT,
        value: this.multiValues,
        options: this.options,
        isEditable: true,
      };
    },
    code() {
      if (this.value?.text == null && !this.isMultiSelect) return '';
      const { type } = this.selectedInputParameter;
      if (type === 'string') return `${this.variable} = '${this.value?.text}'`;
      if (type === 'number') return `${this.variable} = ${parseFloat(this.value?.text)}`;
      if (type === 'array') {
        const names = this.multiValues.map((x) => x?.name ?? '');
        if (names.length === 0) return `${this.variable} = []`;
        return `${this.variable} = ['${names.join("', '")}']`;
      }
      if (type === 'file') return `import pandas as pd\n${this.variable} = pd.read_csv('./${this.value?.text}')`;
      return '';
    },
    isWideScreen() {
      return this.layout.state.isWideScreen;
    },
    containerStyle() {
      return {
        // background: this.appTheme.palette.neutral[0],
        position: 'relative',
        // border: `1px solid ${this.appTheme.palette.neutral[100]}`,
        borderRadius: '4px',
        maxWidth: '100%',
        width: this.isWideScreen ? 'calc(100%)' : '708px',
        margin: '0px auto',
      };
    },
    cellContainerStyle() {
      return {
        ...this.defaultCellContainerStyle,
        background: this.appTheme.palette.neutral[0],
        color: this.appTheme.palette.neutral[900],
      };
    },
    urlContainerStyle() {
      return {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: '4px',
        height: '32px',
        padding: '4px 6px',
        cursor: 'text',
        position: 'relative',
        marginTop: '4px',
        background: this.appTheme.palette.neutral[0],
        boxShadow: this.appTheme.inputBoxShadow,
      };
    },
    titleStyle() {
      return {
        color: this.appTheme.palette.neutral[900],
        fontSize: '0.875rem',
      };
    },
    progressBarContainerStyle() {
      const height = '0px';
      return {
        border: `0.5px solid ${this.appTheme.palette.neutral[100]}`,
        height,
        width: '100%',
      };
    },
    progressBarStyle() {
      return {
        background: this.appTheme.palette.primary[500],
        width: '0%',
        height: '2px',
      };
    },
    backgroundForStatus() {
      return this.rgbWithOpacity(this.appTheme.colors.gray, this.softOpacity);
    },
    colorForStatus() {
      return this.appTheme.palette.neutral[900];
    },
    dfStyle() {
      return {
        ...this.defaultDfStyle,
        color: this.appTheme.palette.primary[500],
        background: this.appTheme.palette.primary[100],
        border: `1px solid ${this.appTheme.palette.primary[200]}`,
      };
    },
    statusStyle() {
      return {
        borderRadius: '16px',
        background: this.backgroundForStatus,
        color: this.colorForStatus,
        fontWeight: 'bold',
        width: 'fit-content',
        maxWidth: '180px',
        padding: '4px 12px',
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '0.75rem',
        height: '24px',
      };
    },
    variableStyle() {
      return {
        display: 'flex',
        alignItems: 'center',
        pointerEvents: 'none',
        transform: 'translateX(-4px)',
        marginTop: '4px',
      };
    },
    fileUploadStyle() {
      return {
        display: 'flex',
        color: this.appTheme.palette.neutral[900],
        border: `1px solid ${this.appTheme.palette.neutral[100]}`,
        borderRadius: '4px',
        padding: '2px',
      };
    },
    ...mapGetters('modernPages', ['pageObject', 'currPageId']),
    getNumericValueFromVuex() {
      return this.pageObject(this.id).properties.outputs.inputParameter.value?.number;
    },
    getTextValueFromVuex() {
      return this.pageObject(this.id).properties.outputs.inputParameter.value?.text;
    },
    getTitleFromVuex() {
      return this.pageObject(this.id).properties.title;
    },
  },
  watch: {
    textValue(newVal, oldVal) {
      if (this.isDropdown) return;
      if (newVal === oldVal) return;
      if (newVal === this.getTextValueFromVuex) return;
      if (this.timeoutId != null) {
        window.clearTimeout(this.timeoutId);
        this.timeoutId = null;
      }
      this.timeoutId = window.setTimeout(() => {
        this.handleTextValueChange(newVal, false);
        this.timeoutId = null;
      }, 500);
    },
    numericValue(newVal, oldVal) {
      if (this.isDropdown) return;
      if (newVal === oldVal) return;
      if (this.timeoutId != null) {
        clearTimeout(this.timeoutId);
        this.timeoutId = null;
      }
      this.timeoutId = setTimeout(() => {
        this.handleNumericValueChange(newVal);
        this.timeoutId = null;
      }, 500);
    },
    getNumericValueFromVuex(newVal) {
      this.numericValue = newVal;
    },
    getTextValueFromVuex(newVal) {
      this.textValue = newVal;
    },
    getTitleFromVuex(newVal) {
      this.title = newVal;
    },
  },
  methods: {
    uploadFile() {
      const payload = {
        keys: ['data'],
        pageId: this.id,
        isFromInputEmbed: true,
      };
      this.showModal2('ImportFile', payload);
    },
    updateTitle() {
      if (this.$refs?.title?.innerText === this.page.properties?.title) return;

      this.title = this.$refs?.title?.innerText ?? 'Untitled';
      this.$store.dispatch('modernPages/updateProperties', {
        pageId: this.pageId,
        properties: {
          title: this.title,
        },
        sync: true,
        isInApp: this.isInApp,
      });
    },
    updatePropertiesForInput(update) {
      this.$store.dispatch('modernPages/updateOutputs', {
        pageId: this.pageId,
        outputs: {
          inputParameter: {
            ...this.inputParameter,
            ...update,
          },
        },
        isInApp: this.isInApp,
      });
    },
    handleValueChange(option, execute = true) {
      if (option.id === this.inputParameter?.value?.id && !this.isText) return;
      this.updatePropertiesForInput({ value: option });
      this.updatePropertiesForInput({ fullCode: this.code });
      if (execute) {
        this.runCodeOnValueChange();
      }
    },
    runCodeOnValueChange() {
      this.runCodeForDolphynProcessResult(this.code, 'runInputParam');
      this.runAllBelow();
    },
    handleTextValueChange(value, execute = true) {
      this.handleValueChange({ text: value, id: value }, execute);
    },
    handleNumericValueChange(value) {
      this.handleValueChange({ text: value, number: parseFloat(value), id: value });
    },
    handleMultiSelectChange(multiValues, options, execute = true) {
      this.updatePropertiesForInput({ multiValues, options });
      this.updatePropertiesForInput({ fullCode: this.code });
      if (execute) {
        this.runCodeOnValueChange();
      }
    },
    runCodeForDolphynProcessResult(code, type) {
      const request = {
        code,
        id: this.id,
        pageId: this.currPageId,
        type,
      };
      this.emitter.emit('run-code-for-dolphyn-process-result', request);
    },
    runAll() {
      this.global.setOutputCommand({
        command: 'runAll',
        id: null,
      });
    },
    runAllBelow() {
      this.global.setOutputCommand({
        command: 'runAllBelow',
        id: this.id,
        codeRunRequestedFromInput: true,
      });
    },
    transitionToPopup(anchor, width, name, props) {
      const component = {
        name,
        props,
      };

      this.showPopup(component, anchor, width);
    },
    showSettings(event) {
      // const anchor = event.currentTarget.getBoundingClientRect();
      const anchor = helpers.cursorRectInWindow({ top: event.pageY, left: event.pageX });
      anchor.top -= 10;

      const componentData = {
        id: this.id,
        anchor,
      };

      const popupWidth = 400;

      let component = 'InputDropdownSettings';
      if (this.isNumeric) {
        component = 'InputSliderSettings';
      }

      this.transitionToPopup(anchor, popupWidth, component, componentData);
    },
    handleResult(response) {
      if (response.id !== this.id) return;
      const { result } = response;
      const tempOptions = result.split(',').map((x) => ({ text: x.trim(), id: x.trim(), name: x.trim(), color: 'gray' }));

      // an xtra check to ensure we dont override color of options that have not changed
      const optionIds = this.options.map((x) => x.id);
      tempOptions.forEach((tOption) => {
        const idx = optionIds.indexOf(tOption.id);
        if (idx >= 0) {
          tOption.color = this.options[idx].color ?? 'gray';
        }
      });

      this.updatePropertiesForInput({ options: tempOptions });
    },
    editValueForMultiSelect(event) {
      let rect = event.currentTarget.getBoundingClientRect();
      rect = {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: 0,
      };

      const componentName = 'EditListValue';
      const component = {
        name: componentName,
        props: {
          // width: rect.width,
          width: '500',
          propertyId: this.id, // property is the id of the embed
          containerId: this.parentId, // container is the parent
          type: this.meta.type,
          initialValue: cloneDeep(this.meta.value),
          options: cloneDeep(this.meta.options),
          allowNewToken: false,
        },
      };
      this.showSecondaryPopup(component, rect, true, false);
    },
    handleChangePropertyValue(eventObject) {
      // if this event did not come from escape - return immediately
      if (!eventObject.escape) return;
      const { propertyId, containerId } = eventObject;
      if (propertyId !== this.id || containerId !== this.parentId) return;

      const { value, options } = eventObject;

      // if neither value nor options have changed, return immediately
      const hasValueChanged = !isEqual(JSON.parse(JSON.stringify(value)), this.multiValues);
      const haveOptionsChanged = !isEqual(JSON.parse(JSON.stringify(options)), this.options);
      if (!hasValueChanged && !haveOptionsChanged) return;

      const metaObject = this.meta;
      metaObject.value = value;
      if (options != null) {
        metaObject.options = options;
      }

      // only execute code if value has changed, but save stuff nw that we are here
      this.handleMultiSelectChange(metaObject.value, metaObject.options, hasValueChanged);
    },
    handleFinishedFileUpload(response) {
      if (response.pageId !== this.id) return;
      // we set execute to false
      this.handleValueChange({ text: response.fileName, id: response.fileName }, false);
      // we force run the code separately
      this.runCodeOnValueChange();
    },
  },
  created() {
    this.emitter.on('handle-input-embed-result', this.handleResult);
    this.emitter.on('did-change-property-value', this.handleChangePropertyValue);
    this.emitter.on('finished-file-upload', this.handleFinishedFileUpload);
  },
  mounted() {
    this.textValue = this.value?.text ?? '';
    this.numericValue = parseFloat(this.value?.number ?? 0);
    this.title = this.page?.properties?.title ?? '';
  },
  unmounted() {
    this.emitter.off('handle-input-embed-result', this.handleResult);
    this.emitter.off('did-change-property-value', this.handleChangePropertyValue);
    this.emitter.off('finished-file-upload', this.handleFinishedFileUpload);
  },
};
</script>
