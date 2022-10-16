<!-- eslint-disable max-len -->
<template>
  <div :style="containerStyle">
    <div
      v-for="section in sections"
      :key="section.title"
      :style="sectionStyle"
    >
      <label :style="{ fontSize: appTheme.fontSize.f3, color: appTheme.palette.neutral[300], textTransform: 'uppercase', fontWeight: 500 }">{{ section.title }}</label>
      <div v-for="item in section.items" :key="item.label" :style="sectionRowStyle">
        <label :style="{ fontSize: appTheme.fontSize.f3 }">{{ item.label }}</label>
        <div style="flex-grow: 1; flex-shrink: 1;" />
        <div :style="{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: '4px', flexGrow: 0, flexShrink: 0, width: '180px', padding: `${appTheme.spacing.s1} 0px` }">
          <StackedButton
            v-for="option in item.options" :key="option"
            :style="{ height: '32px', width: '32px', flexGrow: 0, flexShrink: 0 }"
            :isSelected="`${item.id} ${option}` === selectedId"
            class="smooth"
            @click="$emit('selected-item-id', `${item.id} ${option}`)"
          >
            <template v-slot:top>
              <div :style="getStyleForColorOption(item.id, option)"></div>
            </template>
          </StackedButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import StackedButton from '@/components/Common/Button/StackedButton.vue';

export default {
  setup() {
    return {};
  },
  components: {
    StackedButton,
  },
  emits: ['selected-item-id'],
  props: {
    items: {
      type: Array,
    },
    selectedId: {
      type: String,
    },
    options: {
      type: Array,
    },
  },
  computed: {
    sections() {
      return [
        {
          title: 'Primary',
          items: [
            {
              label: 'Blue',
              id: 'primary',
              options: this.options.filter((obj) => obj.id.startsWith('primary')).map((obj) => parseInt(obj.id.split(' ')[1], 10)).reverse(),
            },
          ],
        },
        {
          title: 'Neutral',
          items: [
            {
              label: 'Gray',
              id: 'neutral',
              options: this.options.filter((obj) => obj.id.startsWith('neutral')).map((obj) => parseInt(obj.id.split(' ')[1], 10)).reverse(),
            },
          ],
        },
        {
          title: 'Support',
          items: [
            {
              label: 'Green',
              id: 'success',
              options: this.options.filter((obj) => obj.id.startsWith('success')).map((obj) => parseInt(obj.id.split(' ')[1], 10)).reverse(),
            },
            {
              label: 'Red',
              id: 'danger',
              options: this.options.filter((obj) => obj.id.startsWith('danger')).map((obj) => parseInt(obj.id.split(' ')[1], 10)).reverse(),
            },
            {
              label: 'Yellow',
              id: 'warning',
              options: this.options.filter((obj) => obj.id.startsWith('warning')).map((obj) => parseInt(obj.id.split(' ')[1], 10)).reverse(),
            },
            {
              label: 'Supporting',
              id: 'supporting',
              options: this.options.filter((obj) => obj.id.startsWith('supporting')).map((obj) => parseInt(obj.id.split(' ')[1], 10)).reverse(),
            },
          ],
        },
        {
          title: 'Pure',
          items: [
            {
              label: 'Pure',
              id: 'neutral',
              options: [1000, 0],
            },
          ],
        },
      ];
    },
    containerStyle() {
      return {
        width: '290px',
        height: '100%',
        borderRadius: this.appTheme.borderRadius.large,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: this.appTheme.spacing.s4,
        padding: `${this.appTheme.spacing.s4} 0px`,
      };
    },
    sectionStyle() {
      return {
        padding: `0px ${this.appTheme.spacing.s4}`,
        width: '100%',
      };
    },
    sectionRowStyle() {
      return {
        display: 'flex',
        gap: '8px',
        justifyContent: 'start',
        alignItems: 'center',
        width: '100%',
      };
    },
  },
  methods: {
    getStyleForColorOption(id, option) {
      return {
        width: '20px',
        height: '20px',
        borderRadius: this.appTheme.borderRadius.large,
        background: this.appTheme.palette[id][option],
      };
    },
  },
  mounted() {
    console.log(this.options);
  },
};
</script>

<style scoped>
.smooth {
  --smooth-corners: 4;
  mask-image: paint(smooth-corners);
}
</style>
