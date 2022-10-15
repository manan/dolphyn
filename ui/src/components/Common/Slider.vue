<template>
  <div :style="outerContainerStyle">
    <label>{{localValue}}</label>
    <div :style="containerStyle">
      <label>{{min}}</label>
      <input
        type="range"
        :min="min"
        :max="max"
        :step="step"
        v-model="localValue"
        @change="handleChange($event)"
      />
      <label>{{max}}</label>
    </div>
  </div>
</template>
<script>
export default {
  name: 'Slider',
  emits: ['update:modelValue', 'did-change'],
  props: {
    min: {
      type: Number,
      default: 0,
    },
    max: {
      type: Number,
      default: 10,
    },
    step: {
      type: Number,
      default: 1,
    },
    modelValue: Number,
    showLabels: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      defaultContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
      },
    };
  },
  computed: {
    localValue: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit('update:modelValue', parseFloat(value));
      },
    },
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        accentColor: this.appTheme.palette.primary[500],
        color: this.appTheme.palette.neutral[900],
      };
    },
    outerContainerStyle() {
      return {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        color: this.appTheme.palette.neutral[900],
      };
    },
  },
  methods: {
    handleChange(e) {
      this.localValue = e.target.value;
      this.$emit('did-change', this.localValue);
    },
  },
  mounted() {
    this.localValue = this.value ?? this.min;
  },
};
</script>
