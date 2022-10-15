/* eslint-disable object-curly-newline */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable arrow-body-style */
import { reactive, readonly } from 'vue';
import deisgnUtils from '@/utilities/design';

const { allThemes, spacing, borderRadius, fontSize, opacity, colors } = deisgnUtils;

const THEME_KEY = 'd_themeName';

const state = reactive({
  themeName: 'light1',
  themeList: Object.keys(allThemes).map((key) => (allThemes[key].paletteRepresentation)),
});

const initializeTheme = () => {
  const themeName = window.localStorage.getItem(THEME_KEY);
  if (themeName == null) {
    state.themeName = 'light1';
    window.localStorage.setItem(THEME_KEY, 'light1');
    return;
  }

  state.themeName = themeName;
};

const changeTheme = (newTheme) => {
  state.themeName = newTheme;
  window.localStorage.setItem(THEME_KEY, newTheme);
};

const appTheme = () => {
  const { palette, paletteExtensions } = allThemes[state.themeName] ?? allThemes.light1;

  return readonly({
    ...paletteExtensions,
    colors,
    spacing,
    borderRadius,
    fontSize,
    opacity,
    palette,
    name: state.themeName,
  });
};

export default {
  state: readonly(state),
  appTheme,
  initializeTheme,
  changeTheme,
};
