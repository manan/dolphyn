/* eslint-disable max-len */
/* eslint-disable arrow-body-style */
/* eslint-disable no-unneeded-ternary */
/* eslint-disable func-names */
import { reactive, readonly } from 'vue';

import theme from './theme';

const appTheme = theme.appTheme();

const allowedLevelsForColors = [900, 500, 300, 100, 50];
const colorTypes = ['primary', 'neutral', 'success', 'warning', 'danger', 'supporting'];

const getColorConfig = () => {
  let result: any[] = [];
  colorTypes.forEach((colorType) => {
    const capitalColorType = `${colorType.charAt(0).toUpperCase()}${colorType.slice(1)}`;
    const items = Object.keys(appTheme.palette[colorType]).filter((id) => allowedLevelsForColors.includes(parseInt(id, 10))).map((id) => ({ id: `${colorType} ${id}`, name: `${capitalColorType} ${id}` }));
    result = [...result, ...items];
  });
  return result;
};

const state = reactive({
  options: {
    colors: getColorConfig(),
    background: getColorConfig(),
    theme: theme.state.themeList,
    headerStyle: [
      {
        id: 'none',
        label: '',
        value: 'none',
      },
      {
        id: 'plainWithBorder',
        label: '',
        value: 'plainWithBorder',
      },
      {
        id: 'plainWithoutBorder',
        label: '',
        value: 'plainWithoutBorder',
      },
      {
        id: 'colored',
        label: '',
        value: 'colored',
      },
    ],
  },
  configs: {
    app: {
      configPaneSkaffold: [
        {
          title: 'Color',
          items: [
            {
              type: 'keyValue',
              label: 'Background',
              id: 'background',
              value: null,
              selectedId: 'neutral 0',
              options: [],
              isRequired: true,
            },
          ],
        },
        {
          title: 'Theme',
          items: [
            {
              type: 'keyValue',
              label: 'Theme',
              id: 'theme',
              value: null,
              selectedId: 'light1',
              options: [],
              isRequired: true,
            },
          ],
        },
        {
          title: 'Header Style',
          items: [
            {
              type: 'headerStyle',
              label: 'Header Style',
              id: 'headerStyle',
              value: null,
              selectedId: 'colored',
              options: [],
              isRequired: true,
            },
          ],
        },
      ],
    },
  },
});

export default {
  state: readonly(state),
};
