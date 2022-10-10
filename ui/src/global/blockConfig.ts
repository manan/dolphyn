/* eslint-disable arrow-body-style */
/* eslint-disable no-unneeded-ternary */
/* eslint-disable func-names */
import { reactive, readonly } from 'vue';
import theme from './theme';

const state = reactive({
  options: {
    colors: Object.keys((theme.appTheme as any).palette?.primary ?? {}).map((id) => ({ id: `primary ${id}`, name: `Primary ${id}` })),
    icons: [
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
    borderRadius: [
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
    buttoStates: [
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
    actions: [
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
});

export default {
  state: readonly(state),
};
