/* eslint-disable max-len */
/* eslint-disable arrow-body-style */
/* eslint-disable no-unneeded-ternary */
/* eslint-disable func-names */
import { reactive, readonly } from 'vue';

import theme from './theme';

const appTheme = theme.appTheme();

const allowedLevelsForColors = ['50'];
const colorTypes = ['primary', 'neutral', 'success', 'warning', 'danger', 'supporting'];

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
    colors: getColorConfig(),
    background: getColorConfig(),
  },
});

export default {
  state: readonly(state),
};
