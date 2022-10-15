/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable arrow-body-style */
import { reactive, readonly } from 'vue';
import deisgnUtils from '@/utilities/design';

const { allThemes } = deisgnUtils;

const THEME_KEY = 'd_themeName';

const state = reactive({
  themeName: 'light1',
});

// Using Apple's MacOS Vibrant system colors from their Human interface guidelines
// https://developer.apple.com/design/human-interface-guidelines/foundations/color

const colors = {
  blue: 'rgb(0, 112, 245)',
  orange: 'rgb(245, 139, 0)',
  yellow: 'rgb(245, 194, 0)',
  green: 'rgb(30, 195, 55)',
  red: 'rgb(255, 49, 38)',
  gray: 'rgb(132, 132, 137)',
  purple: 'rgb(159, 75, 201)',
  mint: 'rgb(0, 189, 180)',
  teal: 'rgb(46, 167, 189)',
  cyan: 'rgb(65, 175, 220)',
  indigo: 'rgb(84, 82, 204)',
  pink: 'rgb(245, 35, 75)',
  brown: 'rgb(152, 122, 84)',
};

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

const spacing = {
  s1: '4px',
  s2: '8px',
  s3: '12px',
  s4: '16px',
  s5: '24px',
  s6: '32px',
  s7: '48px',
};

const borderRadius = {
  small: '2px',
  medium: '4px',
  large: '8px',
  extraLarge: '16px',
  giant: '32px',
};

const fontSize = {
  f1: '0.5rem',
  f2: '0.625rem',
  f3: '0.75rem',
  f4: '0.875rem',
  f5: '1rem',
  f6: '1.25rem',
  f7: '1.5rem',
  f8: '2rem',
};

const opacity = {
  soft: 0.16,
  active: 0.24,
  tag: 0.25,
  tableCell: 0.08,
  hover: 0.16,
  chart: 0.3,
};

// const palette = {
//   primary: {
//     50: 'hsl(201, 100%, 96%)',
//     100: 'hsl(200, 88%, 90%)',
//     200: 'hsl(200, 71%, 80%)',
//     300: 'hsl(200, 66%, 69%)',
//     400: 'hsl(200, 60%, 58%)',
//     500: 'hsl(200, 54%, 49%)',
//     600: 'hsl(200, 59%, 43%)',
//     700: 'hsl(200, 68%, 35%)',
//     800: 'hsl(200, 72%, 31%)',
//     900: 'hsl(200, 82%, 24%)',
//   },
//   accent1: {
//     50: 'hsl(125, 65%, 93%)',
//     100: 'hsl(126, 49%, 84%)',
//     200: 'hsl(122, 42%, 75%)',
//     300: 'hsl(123, 38%, 63%)',
//     400: 'hsl(123, 35%, 51%)',
//     500: 'hsl(122, 39%, 41%)',
//     600: 'hsl(122, 47%, 35%)',
//     700: 'hsl(125, 56%, 29%)',
//     800: 'hsl(125, 73%, 20%)',
//     900: 'hsl(125, 86%, 14%)',
//   },
//   accent2: {
//     50: 'hsl(262, 61%, 93%)',
//     100: 'hsl(261, 68%, 84%)',
//     200: 'hsl(261, 54%, 68%)',
//     300: 'hsl(261, 47%, 58%)',
//     400: 'hsl(262, 43%, 51%)',
//     500: 'hsl(262, 48%, 46%)',
//     600: 'hsl(262, 60%, 38%)',
//     700: 'hsl(262, 69%, 31%)',
//     800: 'hsl(262, 72%, 25%)',
//     900: 'hsl(263, 85%, 18%)',
//   },
//   accent3: {
//     50: 'hsl(360, 100%, 97%)',
//     100: 'hsl(360, 82%, 89%)',
//     200: 'hsl(360, 77%, 78%)',
//     300: 'hsl(360, 71%, 66%)',
//     400: 'hsl(360, 64%, 55%)',
//     500: 'hsl(360, 67%, 44%)',
//     600: 'hsl(360, 72%, 38%)',
//     700: 'hsl(360, 79%, 32%)',
//     800: 'hsl(360, 85%, 25%)',
//     900: 'hsl(360, 92%, 20%)',
//   },
//   accent4: {
//     50: 'hsl(45, 100%, 96%)',
//     100: 'hsl(45, 90%, 88%)',
//     200: 'hsl(45, 86%, 81%)',
//     300: 'hsl(43, 90%, 76%)',
//     400: 'hsl(43, 89%, 70%)',
//     500: 'hsl(42, 78%, 60%)',
//     600: 'hsl(42, 63%, 48%)',
//     700: 'hsl(43, 72%, 37%)',
//     800: 'hsl(43, 77%, 27%)',
//     900: 'hsl(43, 86%, 17%)',
//   },
//   neutral: {
//     0: 'hsl(216, 0%, 100%)',
//     50: 'hsl(216, 33%, 97%)',
//     100: 'hsl(214, 15%, 91%)',
//     200: 'hsl(210, 16%, 82%)',
//     300: 'hsl(211, 13%, 65%)',
//     400: 'hsl(211, 10%, 53%)',
//     500: 'hsl(211, 12%, 43%)',
//     600: 'hsl(209, 14%, 37%)',
//     700: 'hsl(209, 18%, 30%)',
//     800: 'hsl(209, 20%, 25%)',
//     900: 'hsl(210, 24%, 16%)',
//   },
//   success: {},
//   danger: {},
//   warning: {},
//   purple: {},
// };

// palette.success = { ...palette.accent1 };
// palette.danger = { ...palette.accent3 };
// palette.warning = { ...palette.accent4 };
// palette.purple = { ...palette.accent2 };

// const paletteExtensions = {
//   mainBackground: palette.neutral[0],
//   hoverBackground: palette.neutral[50],
//   subtitleText: palette.neutral[300],
//   buttonBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.1) 0px 2px 4px',
//   inputBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px inset',
//   popupBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
//   modalBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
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
