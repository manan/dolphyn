import { reactive, readonly } from 'vue';

const THEME_KEY = 'd_isDarkMode';

const state = reactive({
  isDarkMode: false,
});

// Using Apple's MacOS Vibrant system colors from their Human interface guidelines
// https://developer.apple.com/design/human-interface-guidelines/foundations/color

const lightColors = {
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

const darkColors = {
  blue: 'rgb(20, 142, 255)',
  orange: 'rgb(255, 169, 20)',
  yellow: 'rgb(255, 224, 20)',
  green: 'rgb(60, 225, 85)',
  red: 'rgb(255, 79, 68)',
  gray: 'rgb(162, 162, 167)',
  purple: 'rgb(204, 101, 255)',
  mint: 'rgb(108, 224, 219)',
  teal: 'rgb(68, 212, 237)',
  cyan: 'rgb(90, 205, 250)',
  indigo: 'rgb(99, 97, 242)',
  pink: 'rgb(255, 65, 105)',
  brown: 'rgb(182, 152, 114)',
};

const initializeTheme = () => {
  const isDark = window.localStorage.getItem(THEME_KEY);
  if (isDark == null) {
    state.isDarkMode = false;
    window.localStorage.setItem(THEME_KEY, 'false');
    return;
  }

  state.isDarkMode = (isDark === 'true');
};

const toggleDarkMode = (isDark) => {
  state.isDarkMode = isDark;
  window.localStorage.setItem(THEME_KEY, isDark);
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

const lightPalette = {
  primary: {
    50: 'hsl(201, 100%, 96%)',
    100: 'hsl(200, 88%, 90%)',
    200: 'hsl(200, 71%, 80%)',
    300: 'hsl(200, 66%, 69%)',
    400: 'hsl(200, 60%, 58%)',
    500: 'hsl(200, 54%, 49%)',
    600: 'hsl(200, 59%, 43%)',
    700: 'hsl(200, 68%, 35%)',
    800: 'hsl(200, 72%, 31%)',
    900: 'hsl(200, 82%, 24%)',
  },
  accent1: {
    50: 'hsl(125, 65%, 93%)',
    100: 'hsl(126, 49%, 84%)',
    200: 'hsl(122, 42%, 75%)',
    300: 'hsl(123, 38%, 63%)',
    400: 'hsl(123, 35%, 51%)',
    500: 'hsl(122, 39%, 41%)',
    600: 'hsl(122, 47%, 35%)',
    700: 'hsl(125, 56%, 29%)',
    800: 'hsl(125, 73%, 20%)',
    900: 'hsl(125, 86%, 14%)',
  },
  accent2: {
    50: 'hsl(262, 61%, 93%)',
    100: 'hsl(261, 68%, 84%)',
    200: 'hsl(261, 54%, 68%)',
    300: 'hsl(261, 47%, 58%)',
    400: 'hsl(262, 43%, 51%)',
    500: 'hsl(262, 48%, 46%)',
    600: 'hsl(262, 60%, 38%)',
    700: 'hsl(262, 69%, 31%)',
    800: 'hsl(262, 72%, 25%)',
    900: 'hsl(263, 85%, 18%)',
  },
  accent3: {
    50: 'hsl(360, 100%, 97%)',
    100: 'hsl(360, 82%, 89%)',
    200: 'hsl(360, 77%, 78%)',
    300: 'hsl(360, 71%, 66%)',
    400: 'hsl(360, 64%, 55%)',
    500: 'hsl(360, 67%, 44%)',
    600: 'hsl(360, 72%, 38%)',
    700: 'hsl(360, 79%, 32%)',
    800: 'hsl(360, 85%, 25%)',
    900: 'hsl(360, 92%, 20%)',
  },
  accent4: {
    50: 'hsl(45, 100%, 96%)',
    100: 'hsl(45, 90%, 88%)',
    200: 'hsl(45, 86%, 81%)',
    300: 'hsl(43, 90%, 76%)',
    400: 'hsl(43, 89%, 70%)',
    500: 'hsl(42, 78%, 60%)',
    600: 'hsl(42, 63%, 48%)',
    700: 'hsl(43, 72%, 37%)',
    800: 'hsl(43, 77%, 27%)',
    900: 'hsl(43, 86%, 17%)',
  },
  neutral: {
    0: 'hsl(216, 0%, 100%)',
    50: 'hsl(216, 33%, 97%)',
    100: 'hsl(214, 15%, 91%)',
    200: 'hsl(210, 16%, 82%)',
    300: 'hsl(211, 13%, 65%)',
    400: 'hsl(211, 10%, 53%)',
    500: 'hsl(211, 12%, 43%)',
    600: 'hsl(209, 14%, 37%)',
    700: 'hsl(209, 18%, 30%)',
    800: 'hsl(209, 20%, 25%)',
    900: 'hsl(210, 24%, 16%)',
  },
  success: {},
  danger: {},
  warning: {},
  purple: {},
};

lightPalette.success = { ...lightPalette.accent1 };
lightPalette.danger = { ...lightPalette.accent3 };
lightPalette.warning = { ...lightPalette.accent4 };
lightPalette.purple = { ...lightPalette.accent2 };

const darkPalette = {
  ...lightPalette,
};

const darkTheme = {
  sidebarBackground: darkPalette.neutral[900],
  mainBackground: darkPalette.neutral[900],
  codeSnippetBackground: darkPalette.neutral[800],
  codeInlineBackground: darkPalette.primary[100],
  codeInlineBorder: darkPalette.primary[200],
  hoverBackground: darkPalette.neutral[800],
  activeBackground: 'rgb(63, 68, 71)',
  popupBackground: 'hsl(0, 0%, 22%)',
  tooltipBackground: 'rgb(202, 204, 206)',
  selectBackground: 'rgba(15, 15, 15, 0.3)',
  toggleBackground: 'rgba(202, 204, 206, 0.3)',
  tableBackground: 'rgb(63, 68, 71)',
  headingText: 'rgba(255, 255, 255, 0.9)',
  subtitleText: 'rgba(255, 255, 255, 0.6)',
  tooltipText: '#333',
  tooltipSubtitleText: 'rgba(47, 52, 55, 0.6)',
  blueText: 'white', // what looks good against a teal background - white is actually low constrast
  blueTextPure: 'rgb(20, 142, 255)',
  buttonBoxShadow: 'rgba(150, 150, 150, 0.2) 0px 0px 0px 1px, rgba(150, 150, 150, 0.2) 0px 2px 4px',
  inputBoxShadow: 'rgba(150, 150, 150, 0.2) 0px 0px 0px 1px inset',
  popupBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.2) 0px 3px 6px, rgba(15, 15, 15, 0.4) 0px 9px 24px',
  modalBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.2) 0px 5px 10px, rgba(15, 15, 15, 0.4) 0px 15px 40px',
  svgButtonActiveBackground: 'rgb(63, 68, 71)',
  primaryIconStroke: 'rgba(255, 255, 255, 0.9)',
  flippedPrimaryIconStroke: '#FFF',
  secondaryIconStroke: 'rgba(255, 255, 255, 0.6)',
  primaryColor: 'rgb(20, 142, 255)',
  primaryColorHover: 'rgb(0, 125, 241)',
  primaryColorActive: 'rgb(0, 107, 207)',
};

const lightTheme = {
  sidebarBackground: lightPalette.neutral[0],
  mainBackground: lightPalette.neutral[0],
  codeSnippetBackground: lightPalette.neutral[800],
  codeInlineBackground: lightPalette.primary[100],
  codeInlineBorder: lightPalette.primary[200],
  hoverBackground: lightPalette.neutral[100],
  activeBackground: 'rgb(240, 240, 242)',
  popupBackground: 'white',
  tooltipBackground: 'rgb(15, 15, 15)',
  selectBackground: 'white',
  toggleBackground: 'rgba(135, 131, 120, 0.3)',
  tableBackground: 'rgb(247, 247, 245)',
  headingText: '#1F1F1E',
  subtitleText: '#AEAEAE',
  tooltipText: 'white',
  tooltipSubtitleText: 'rgba(255, 255, 255, 0.6)',
  blueText: 'white',
  blueTextPure: 'rgb(0, 112, 245)',
  buttonBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.1) 0px 2px 4px',
  inputBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px inset',
  popupBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
  modalBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
  svgButtonActiveBackground: 'rgba(55, 53, 47, 0.5)',
  primaryIconStroke: '#1F1F1E',
  flippedPrimaryIconStroke: '#FFF',
  secondaryIconStroke: '#AEAEAE',
  primaryColor: 'rgb(0, 112, 245)',
  primaryColorHover: 'rgb(0, 96, 211)',
  primaryColorActive: 'rgb(0, 81, 177)',
};

const appTheme = () => {
  if (state.isDarkMode) {
    return readonly({
      ...darkTheme,
      colors: darkColors,
      spacing,
      borderRadius,
      fontSize,
      opacity,
      palette: darkPalette,
      name: 'dark',
    });
  }

  return readonly({
    ...lightTheme,
    colors: lightColors,
    spacing,
    borderRadius,
    fontSize,
    opacity,
    palette: lightPalette,
    name: 'light',
  });
};

export default {
  state: readonly(state),
  appTheme,
  initializeTheme,
  toggleDarkMode,
};
