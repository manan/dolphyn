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
});

// Using Apple's MacOS Vibrant system colors from their Human interface guidelines
// https://developer.apple.com/design/human-interface-guidelines/foundations/color

// const colors = {
//   blue: 'rgb(0, 112, 245)',
//   orange: 'rgb(245, 139, 0)',
//   yellow: 'rgb(245, 194, 0)',
//   green: 'rgb(30, 195, 55)',
//   red: 'rgb(255, 49, 38)',
//   gray: 'rgb(132, 132, 137)',
//   purple: 'rgb(159, 75, 201)',
//   mint: 'rgb(0, 189, 180)',
//   teal: 'rgb(46, 167, 189)',
//   cyan: 'rgb(65, 175, 220)',
//   indigo: 'rgb(84, 82, 204)',
//   pink: 'rgb(245, 35, 75)',
//   brown: 'rgb(152, 122, 84)',
// };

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

// const spacing = {
//   s1: '4px',
//   s2: '8px',
//   s3: '12px',
//   s4: '16px',
//   s5: '24px',
//   s6: '32px',
//   s7: '48px',
// };

// const borderRadius = {
//   small: '2px',
//   medium: '4px',
//   large: '8px',
//   extraLarge: '16px',
//   giant: '32px',
// };

// const fontSize = {
//   f1: '0.5rem',
//   f2: '0.625rem',
//   f3: '0.75rem',
//   f4: '0.875rem',
//   f5: '1rem',
//   f6: '1.25rem',
//   f7: '1.5rem',
//   f8: '2rem',
// };

// const opacity = {
//   soft: 0.16,
//   active: 0.24,
//   tag: 0.25,
//   tableCell: 0.08,
//   hover: 0.16,
//   chart: 0.3,
// };

const { palette, paletteExtensions } = allThemes[state.themeName] ?? allThemes.light1;

const appTheme = () => {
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
