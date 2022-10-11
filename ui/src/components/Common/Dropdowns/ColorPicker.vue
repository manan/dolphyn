<!-- eslint-disable max-len -->
<template>
  <div :style="containerStyle">
    <div
      v-for="section in sections"
      :key="section.title"
      :style="sectionStyle"
    >
      <label>{{ section.title }}</label>
      <div v-for="item in section.items" :key="item.label" :style="sectionRowStyle">
        <label :style="{ flexGrow: 1 }">{{ item.label }}</label>
        <div style="flex-grow: 1; flex-shrink: 1;" />
        <div :style="{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px', flexGrow: 0, flexShrink: 0, width: '180px' }">
          <StackedButton
            v-for="option in item.options" :key="option"
            :style="{ height: '32px', width: '32px', flexGrow: 0, flexShrink: 0 }"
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
  computed: {
    sections() {
      return [
        {
          title: 'Primary',
          items: [
            {
              label: 'Blue',
              id: 'primary',
              options: [100, 300, 500, 700, 900],
            },
          ],
        },
        {
          title: 'Neutral',
          items: [
            {
              label: 'Gray',
              id: 'neutral',
              options: [100, 300, 500, 700, 900],
            },
          ],
        },
        {
          title: 'Support',
          items: [
            {
              label: 'Green',
              id: 'success',
              options: [100, 300, 500, 700, 900],
            },
            {
              label: 'Red',
              id: 'danger',
              options: [100, 300, 500, 700, 900],
            },
            {
              label: 'Yellow',
              id: 'warning',
              options: [100, 300, 500, 700, 900],
            },
            {
              label: 'Purple',
              id: 'accent4',
              options: [100, 300, 500, 700, 900],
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
      console.log(id, option);
      return {
        width: '24px',
        height: '24px',
        borderRadius: this.appTheme.borderRadius.large,
        background: this.appTheme.palette[id][option],
      };
    },
  },
};
</script>

<style scoped>

</style>
