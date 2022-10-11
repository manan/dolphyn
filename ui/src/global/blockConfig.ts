/* eslint-disable max-len */
/* eslint-disable arrow-body-style */
/* eslint-disable no-unneeded-ternary */
/* eslint-disable func-names */
import { reactive, readonly } from 'vue';
import theme from './theme';

const appTheme = theme.appTheme();

const allowedLevelsForColors = ['100', '300', '500', '700', '900'];
const colorTypes = ['primary', 'neutral', 'success', 'warning', 'danger'];

const getColorConfig = () => {
  let result: any[] = [];
  colorTypes.forEach((colorType) => {
    const capitalColorType = `${colorType.charAt(0).toUpperCase()}${colorType.slice(1)}`;
    const items = Object.keys(appTheme.palette[colorType]).filter((id) => allowedLevelsForColors.includes(id)).map((id) => ({ id: `${colorType} ${id}`, name: `${capitalColorType} ${id}` }));
    result = [...result, ...items];
  });
  return result;
};

const state = reactive({
  options: {
    // colors: Object.keys(appTheme.palette.primary).map((id) => ({ id: `primary ${id}`, name: `Primary ${id}` })),
    // background: Object.keys(appTheme.palette.primary).map((id) => ({ id: `primary ${id}`, name: `Primary ${id}` })),
    colors: getColorConfig(),
    background: getColorConfig(),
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
        value: '16px',
      },
    ],
    buttonStates: [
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
        id: 'confetti',
        name: 'Confetti',
      },
      {
        id: 'more confetti',
        name: 'More Confetti',
      },
    ],
  },
});

export default {
  state: readonly(state),
};
