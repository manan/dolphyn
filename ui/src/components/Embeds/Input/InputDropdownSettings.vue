<template>
  <div :style="containerStyle">
    <div>
      <Select
        :selectedOption="hydrationValue"
        :options="hydrationOptions"
        :defaultOption="hydrationOptions[1]"
        @selected-option="handleHydrationValueChange($event)"
      />
      <div v-if="hydrationValue?.id === 'static'">
        <div :style="textStyle">
          Add comma separated values below.
        </div>
        <Input
          placeholder="Enter values"
          v-model="textValue"
          @did-enter="handleTextValueChange($event)"
        />
      </div>
      <div v-if="hydrationValue?.id === 'dynamic'">
        <div :style="textStyle">
          Select a variable to pull in dynamic values.
        </div>
        <Select
          :selectedOption="value"
          :options="kernelVariables"
          :defaultOption="kernelVariables[0]"
          @selected-option="handleValueChange($event)"
          :style="{ maxWidth: '600px', width: '400px' }"
        />
      </div>
    </div>
    <Button
      title="Save"
      :purpose="'primary'"
      :isLarge="false"
      :style="{ marginLeft: '0px', height: '32px', width: '150px' }"
      @click.stop="save()"
    />
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
/* eslint-disable prefer-destructuring */

import { mapGetters } from 'vuex';

import Input from '@/components/Common/Input.vue';
import Select from '@/components/Common/Select/Select.vue';
import Button from '@/components/Common/Button/Button.vue';

import * as pythonFunctions from '@/helpers/pythonFunctions';

export default {
  name: 'InputDropdownSettings',
  components: {
    Select,
    Input,
    Button,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      textValue: '',
      value: null,
      hydrationValue: null,
      hydrationOptions: [
        {
          text: 'Manual',
          id: 'static',
        },
        {
          text: 'Dynamic',
          id: 'dynamic',
        },
      ],
      defaultContainerStyle: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        maxHeight: '40vh',
        minWidth: '400px',
        padding: '16px',
        gap: '16px',
      },
    };
  },
  computed: {
    id() {
      return this.vProps.id;
    },
    kernelVariables() {
      const tempVarList = this.varList.filter((x) => x.type === 'list' || x.type === 'ndarray' || x.type === 'Series');
      const temp1 = tempVarList.map((item) => ({ text: item.name, id: item.name }));
      const temp2 = this.listVariablesForTables;
      return [...temp1, ...temp2];
    },
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.palette.neutral[0],
      };
    },
    textStyle() {
      return {
        color: this.appTheme.palette.neutral[900],
        fontSize: '0.875rem',
        marginBottom: '4px',
        marginLeft: '2px',
        marginTop: '8px',
      };
    },
    ...mapGetters('codeEnv', ['varList', 'listVariablesForTables']),
    ...mapGetters('modernPages', ['currPage', 'pageObject', 'currPageId']),
  },
  methods: {
    handleValueChange(value) {
      this.value = value;
    },
    handleTextValueChange(value) {
      this.save();
    },
    save() {
      if (this.hydrationValue?.id === 'static') {
        this.emitter.emit('handle-input-embed-result', { id: this.id, result: this.textValue });
      }
      if (this.hydrationValue?.id === 'dynamic') {
        const code = pythonFunctions.codeForArrayValues(this.value?.id);
        console.log(code);
        this.runCodeForDolphynProcessResult(code, 'runInputParamDynamicArray');
      }
      this.hidePopup();
    },
    handleHydrationValueChange(value) {
      this.hydrationValue = value;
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
  },
  mounted() {
    if (this.value == null) {
      this.value = this.kernelVariables[0];
    }
    this.hydrationValue = this.hydrationOptions[1];
    const options = this.pageObject(this.id)?.properties?.outputs?.inputParameter?.options ?? [];
    this.textValue = options.map((x) => x?.text ?? '').join(', ');
  },
};
</script>

<style scoped>

</style>
