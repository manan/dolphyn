<template>
  <Datepicker
    v-model="localValue"
    format="MMMM d yyyy, h:mm aa"
    previewFormat="MMM d yyyy, h:mm"
    :autoApply="true"
    placeholder="Select date"
    :transitions="false"
    :dark="appTheme.name === 'dark'"
    :hideInputIcon="true"
    :is24="false"
    inputClassName="dp-custom-input"
    menuClassName="dp-custom-menu"
    calendarClassName="dp-custom-calendar"
  />
</template>

<script>
import Datepicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';

export default {
  name: 'DatePicker',
  emits: ['selected-date', 'update:modelValue'],
  components: {
    Datepicker,
  },
  props: {
    modelValue: Date,
  },
  data() {
    return {
    };
  },
  computed: {
    localValue: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit('update:modelValue', value);
      },
    },
    headingText() {
      return this.appTheme.palette.neutral[900];
    },
    borderColor() {
      return this.appTheme.palette.neutral[100];
    },
    selectBackground() {
      return this.appTheme.palette.neutral[0];
    },
    hoverBackground() {
      return this.appTheme.palette.neutral[50];
    },
    menuBoxShadow() {
      return this.appTheme.popupBoxShadow;
    },
    blueColor() {
      return this.appTheme.palette.primary[500];
    },
  },
  watch: {
  },
  methods: {
  },
};
</script>
<style>
.dp__theme_dark {
  --dp-menu-border-color: rgba(255, 255, 255, 0.14);
  --dp-primary-color: rgb(10, 189, 227);
  --dp-text-color: rgba(255, 255, 255, 0.9);
  --dp-background-color: hsl(0, 0%, 22%);
}
.dp__theme_light {
  --dp-menu-border-color: #EDEDEC;
  --dp-primary-color: hsl(230, 100%, 60%);
  --dp-text-color: #1F1F1E;
}

.dp-custom-input {
  color: v-bind(headingText);
  font-family: 'Inter';
  font-size: 14px;
  height: 32px;
  border: 1px solid v-bind(borderColor);
  background: v-bind(selectBackground);
  padding: 0px 8px;
}

.dp-custom-input::placeholder {
  color: v-bind(headingText);
}

.dp-custom-input:hover {
  border: 1px solid v-bind(borderColor);
  background: v-bind(hoverBackground);
}

.dp-custom-menu {
  /* box-shadow: v-bind(menuBoxShadow); */
  box-shadow: rgba(15, 15, 15, 0.1) 0px 0px 0px 1px,
  rgba(15, 15, 15, 0.2) 0px 3px 6px, rgba(15, 15, 15, 0.4) 0px 9px 24px;
}

.dp-custom-calendar {
  font-family: 'Inter';
  font-size: 14px;
  font-weight: 400;
}

.dp__arrow_bottom, .dp__arrow_top {
  display: none;
}

.dp__calendar_header_item {
  font-weight: 500;
}

</style>
