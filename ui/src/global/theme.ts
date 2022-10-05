import { reactive, readonly } from 'vue';

const THEME_KEY = 'd_isDarkMode';

const state = reactive({
  isDarkMode: false,
});

const editorLightTheme = {
  '--background': '#FFF',
  '--selection-background': '#C0E6F4',
  '--cursor-color': '#333',
  '--default-color': '#A6A6A6',
  '--line-number-color': '#A6A6A6',
  '--comment-color': '#A6A6A6',
  '--keyword-builtin-color': '#1289A7',
  '--def-color': '#ED4C67',
  '--operator-color': '#F79F1F',
  '--number-color': '#833471',
  '--string-color': '#009432',
  '--var-property-color': '#333',
  '--meta-color': 'rgb(149, 149, 149)',
  '--placeholder-color': '#A6A6A6',
  '--page-link-line-color': 'rgba(55, 53, 47, 0.16)',
  '--page-link-color': 'rgba(55, 53, 47, 0.16)',
  '--dolphyn-model-color': 'rgba(86, 186, 223, 0.8)',
  '--dolphyn-model-hover-color': 'rgba(86, 186, 223, 1.0)',
  '--page-link-hover-color': '#A6A6A6',
  '--block-param-background': 'rgba(18, 203, 196, 0.4)',
  '--block-param-color': '#333',
};

const editorDarkTheme = {
  '--background': 'rgb(48, 52, 55)',
  '--selection-background': '#2F5768',
  '--cursor-color': 'rgba(255, 255, 255, 0.9)',
  '--default-color': 'rgba(255, 255, 255, 0.6)',
  '--line-number-color': 'rgba(255, 255, 255, 0.6)',
  '--comment-color': 'rgba(255, 255, 255, 0.6)',
  '--keyword-builtin-color': '#FDA7DF',
  '--def-color': '#ED4C67',
  '--operator-color': '#FFC312',
  '--number-color': '#FDA7DF',
  '--string-color': '#C4E538',
  '--var-property-color': 'rgba(255, 255, 255, 0.9)',
  '--meta-color': '#8395a7',
  '--placeholder-color': 'rgba(255, 255, 255, 0.6)',
  '--page-link-line-color': 'rgba(255, 255, 255, 0.24)',
  '--page-link-color': 'rgba(255, 255, 255, 0.6)',
  '--page-link-hover-color': 'rgba(255, 255, 255, 0.9)',
  '--dolphyn-model-color': 'rgba(86, 186, 223, 0.8)',
  '--dolphyn-model-hover-color': 'rgba(86, 186, 223, 1.0)',
  '--block-param-background': 'rgba(66, 69, 72, 1.0)',
  '--block-param-color': 'rgba(255, 255, 255, 0.6)',
};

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

const tagsLightTheme = {
  ...lightColors,
};

const tagsDarkTheme = {
  ...darkColors,
};

// using the fucntion to override the hard coded values of colors for tags that we had set in 2021
const mapFromValueToIdForTag = (value) => {
  if (value.startsWith('rgba(18, 137, 167,')) return 'blue';
  if (value.startsWith('rgba(238, 90, 36,')) return 'orange';
  if (value.startsWith('rgba(255, 195, 18,')) return 'yellow';
  if (value.startsWith('rgba(16, 172, 132,')) return 'green';
  if (value.startsWith('rgba(237, 76, 103,')) return 'red';
  if (value.startsWith('rgba(149, 165, 166,')) return 'gray';
  if (value.startsWith('rgba(87, 88, 187,')) return 'purple';
  return 'blue';
};

const tablesLightTheme = {
  ...lightColors,
};

const tablesDarkTheme = {
  ...darkColors,
};

const chartsLightTheme = {
  ...lightColors,
};

const chartsDarkTheme = {
  ...darkColors,
};

const darkTheme = {
  orgIconBackground: 'rgba(202, 204, 206, 0.6)',
  sidebarBackground: '#1F1F1E',
  accentBackground: 'rgb(56, 60, 63)',
  mainBackground: '#1F1F1E',
  codeSnippetBackground: 'hsl(0, 0%, 20%)',
  codeInlineBackground: 'rgba(135, 131, 120, 0.15)',
  codeInlineBorder: 'rgba(135, 131, 120, 0.25)',
  hoverBackground: 'hsl(207, 6%, 29%)',
  secondaryHoverBackground: 'hsl(207, 6%, 39%)', // this is used for hover on top of hover
  activeBackground: 'rgb(63, 68, 71)',
  popupBackground: 'hsl(0, 0%, 22%)',
  modalBackground: 'rgba(15, 15, 15, 0.6)',
  tooltipBackground: 'rgb(202, 204, 206)',
  inputBackground: 'rgba(15, 15, 15, 0.3)',
  selectBackground: 'rgba(15, 15, 15, 0.3)',
  toggleBackground: 'rgba(202, 204, 206, 0.3)',
  toggleSoftBackground: 'rgba(202, 204, 206, 0.1)',
  inputCommandBackground: 'rgb(63, 68, 71)',
  tableBackground: 'rgb(63, 68, 71)',
  orgIconText: 'rgba(255, 255, 255, 0.9)',
  sidebarTitleText: 'rgba(255, 255, 255, 0.4)',
  newPropertyText: 'rgba(255, 255, 255, 0.4)',
  headingText: 'rgba(255, 255, 255, 0.9)',
  descriptionText: 'rgba(255, 255, 255, 0.9)',
  subtitleText: 'rgba(255, 255, 255, 0.6)',
  subtitleSoftText: 'rgba(255, 255, 255, 0.4)',
  tooltipText: '#333',
  tooltipSubtitleText: 'rgba(47, 52, 55, 0.6)',
  blueText: 'white', // what looks good against a teal background - white is actually low constrast
  blueTextPure: 'rgb(20, 142, 255)',
  redText: 'hsl(0, 97%, 67%)',
  border: 'rgba(255, 255, 255, 0.14)',
  greenBorder: 'rgb(137, 196, 157)',
  yellowBorder: 'rgba(255, 212, 0, 0.8)',
  goldBackground: '#E1990E',
  lightGreenBorder: 'rgba(137, 196, 157, 0.5)',
  sidebarBoxShadow: 'rgba(255, 255, 255, 0.14) -1px 0 0 0 inset',
  sidebarSectionBoxShadow: 'rgba(255, 255, 255, 0.07) 0px 1px 0px',
  buttonBoxShadow: 'rgba(150, 150, 150, 0.2) 0px 0px 0px 1px, rgba(150, 150, 150, 0.2) 0px 2px 4px',
  blueButtonBoxShadow: 'rgba(15, 15, 15, 0.2) 0px 0px 0px 1px inset, rgba(15, 15, 15, 0.1) 0px 1px 2px',
  fakeInputButtonBoxShadow: 'rgba(255, 255, 255, 0.1) 0px 0px 0px 1px',
  inputBoxShadow: 'rgba(150, 150, 150, 0.2) 0px 0px 0px 1px inset',
  popupBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.2) 0px 3px 6px, rgba(15, 15, 15, 0.4) 0px 9px 24px',
  modalBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.2) 0px 5px 10px, rgba(15, 15, 15, 0.4) 0px 15px 40px',
  contextButtonBoxShadow: 'rgba(255, 255, 255, 0.07) 1px 0px 0px',
  selectionMenuBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.2) 0px 3px 6px, rgba(15, 15, 15, 0.4) 0px 9px 24px',
  notificationBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.2) 0px 5px 10px, rgba(15, 15, 15, 0.4) 0px 15px 40px',
  svgButtonBackground: 'rgb(71, 76, 80)',
  svgButtonActiveBackground: 'rgb(63, 68, 71)',
  executionStateBackground: '#DFE0E2',
  outputBackground: 'rgba(54, 73, 84, 0.3)',
  redOutputBackground: 'rgba(89, 65, 65, 0.3)',
  yellowOutputBackground: 'rgba(89, 86, 59, 0.3)',
  greenOutputBackground: 'rgba(16, 172, 132, 0.6)',
  preBackground: 'rgb(56, 60, 63)',
  selectedBackground: 'rgba(10, 189, 227, 0.3)',
  selectedActiveBackground: 'rgba(10, 189, 227, 0.4)',
  activeBorder: 'hsla(202, 22%, 52%, 0.5)',
  redSolidBackground: 'hsl(0, 60%, 60%)',
  greenSolidBackground: 'hsl(120, 40%, 60%)',
  blueBackground: 'hsl(191, 98%, 35%)', // slightly more accessible than teal
  blueHoverBackground: 'hsla(193, 94%, 30%, 1)', // slightly more accessible than teal
  blueActiveBackground: 'hsla(193, 94%, 25%, 1)', // slightly more accessible than teal
  primaryIconStroke: 'rgba(255, 255, 255, 0.9)',
  flippedPrimaryIconStroke: '#FFF',
  secondaryIconStroke: 'rgba(255, 255, 255, 0.6)',
  selectedPageBackground: 'rgb(63, 68, 71)',
  primaryColor: 'rgb(20, 142, 255)',
  primaryColorHover: 'rgb(0, 125, 241)',
  primaryColorActive: 'rgb(0, 107, 207)',
};

const lightTheme = {
  orgIconBackground: '#AEAEAE',
  sidebarBackground: 'rgb(255, 255, 255)',
  accentBackground: 'rgb(249, 247, 246)',
  mainBackground: 'rgb(255, 255, 255)',
  codeSnippetBackground: '#0D0D0D',
  codeInlineBackground: 'rgba(135, 131, 120, 0.15)',
  codeInlineBorder: 'rgba(135, 131, 120, 0.25)',
  hoverBackground: '#F5F5F7',
  secondaryHoverBackground: 'hsl(30, 4%, 81%)', // this is used for hover on top of hover
  activeBackground: 'rgb(240, 240, 242)',
  popupBackground: 'white',
  modalBackground: 'rgba(0, 0, 0, 0.4)',
  tooltipBackground: 'rgb(15, 15, 15)',
  inputBackground: 'rgba(242, 241, 238, 0.6)',
  selectBackground: 'white',
  toggleBackground: 'rgba(135, 131, 120, 0.3)',
  toggleSoftBackground: 'rgba(135, 131, 120, 0.1)',
  inputCommandBackground: 'rgba(242, 241, 238, 0.6)',
  tableBackground: 'rgb(247, 247, 245)',
  orgIconText: '#1F1F1E',
  sidebarTitleText: 'rgba(77, 77, 77, 0.8)',
  newPropertyText: 'rgba(55, 53, 47, 0.4)',
  headingText: '#1F1F1E',
  descriptionText: '#4D4D4D',
  subtitleText: '#AEAEAE',
  subtitleSoftText: 'hsl(0, 0%, 70%)',
  tooltipText: 'white',
  tooltipSubtitleText: 'rgba(255, 255, 255, 0.6)',
  blueText: 'white',
  blueTextPure: 'rgb(0, 112, 245)',
  redText: 'hsl(0, 97%, 57%)',
  border: '#EDEDEC',
  greenBorder: 'rgb(2, 132, 15)',
  yellowBorder: 'rgba(255, 212, 0, 0.8)',
  goldBackground: '#E1990E',
  lightGreenBorder: 'rgba(2, 132, 15, 0.3)',
  sidebarBoxShadow: '#EDEDEC -1px 0 0 0 inset',
  sidebarSectionBoxShadow: 'rgba(55, 53, 47, 0.09) 0px 1px 0px',
  buttonBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.1) 0px 2px 4px',
  blueButtonBoxShadow: 'rgba(15, 15, 15, 0.2) 0px 0px 0px 1px inset, rgba(15, 15, 15, 0.1) 0px 1px 2px',
  fakeInputButtonBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px',
  inputBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px inset',
  popupBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
  modalBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
  contextButtonBoxShadow: '#EDEDEC 1px 0px 0px',
  selectionMenuBoxShadow: 'rgba(15, 15, 15, 0.05) 0px 0px 0px 1px, rgba(15, 15, 15, 0.1) 0px 3px 6px, rgba(15, 15, 15, 0.2) 0px 9px 24px',
  notificationBoxShadow: 'rgba(15, 15, 15, 0.05) 0px 0px 0px 1px, rgba(15, 15, 15, 0.1) 0px 5px 10px, rgba(15, 15, 15, 0.2) 0px 15px 40px',
  svgButtonBackground: 'rgba(55, 53, 47, 0.3)',
  svgButtonActiveBackground: 'rgba(55, 53, 47, 0.5)',
  executionStateBackground: '#A6A6A6',
  outputBackground: 'hsl(0, 0%, 97%)',
  redOutputBackground: 'rgba(251, 228, 228, 0.3)',
  yellowOutputBackground: 'rgba(251, 243, 219, 0.3)',
  greenOutputBackground: 'rgba(16, 172, 132, 0.4)',
  preBackground: 'rgb(247, 247, 245)',
  selectedBackground: 'hsla(230, 62%, 47%, 0.3)',
  selectedActiveBackground: 'hsla(230, 62%, 47%, 0.4)',
  activeBorder: 'hsla(202, 22%, 27%, 0.5)',
  redSolidBackground: 'hsl(0, 40%, 40%)',
  greenSolidBackground: 'hsl(120, 40%, 40%)',
  blueBackground: 'hsl(230, 62%, 47%)', // purple
  blueHoverBackground: 'hsl(230, 71%, 35%)', // purple
  blueActiveBackground: 'hsl(230, 71%, 28%)', // purple
  primaryIconStroke: '#1F1F1E',
  flippedPrimaryIconStroke: '#FFF',
  secondaryIconStroke: '#AEAEAE',
  selectedPageBackground: '#F0F0F2',
  primaryColor: 'rgb(0, 112, 245)',
  primaryColorHover: 'rgb(0, 96, 211)',
  primaryColorActive: 'rgb(0, 81, 177)',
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
    100: 'hsl(204, 100%, 86%)',
    200: 'hsl(206, 93%, 73%)',
    300: 'hsl(208, 88%, 62%)',
    400: 'hsl(210, 83%, 53%)',
    500: 'hsl(212, 92%, 43%)',
    600: 'hsl(214, 95%, 36%)',
    700: 'hsl(215, 96%, 32%)',
    800: 'hsl(216, 98%, 25%)',
    900: 'hsl(218, 100%, 17%)',
  },
  accent1: {
    100: 'hsl(180, 77%, 47%)',
    200: 'hsl(172, 97%, 88%)',
    300: 'hsl(182, 85%, 39%)',
    400: 'hsl(174, 96%, 78%)',
    500: 'hsl(184, 90%, 34%)',
    600: 'hsl(176, 87%, 67%)',
    700: 'hsl(186, 91%, 29%)',
    800: 'hsl(178, 78%, 57%)',
    900: 'hsl(188, 91%, 23%)',
  },
  accent2: {
    100: 'hsl(14, 89%, 55%)',
    200: 'hsl(22, 100%, 85%)',
    300: 'hsl(12, 86%, 47%)',
    400: 'hsl(20, 100%, 77%)',
    500: 'hsl(10, 93%, 40%)',
    600: 'hsl(18, 100%, 70%)',
    700: 'hsl(8, 92%, 35%)',
    800: 'hsl(16, 94%, 61%)',
    900: 'hsl(6, 96%, 26%)',
  },
  accent3: {
    100: 'hsl(356, 75%, 53%)',
    200: 'hsl(360, 100%, 87%)',
    300: 'hsl(354, 85%, 44%)',
    400: 'hsl(360, 100%, 80%)',
    500: 'hsl(352, 90%, 35%)',
    600: 'hsl(360, 91%, 69%)',
    700: 'hsl(350, 94%, 28%)',
    800: 'hsl(360, 83%, 62%)',
    900: 'hsl(348, 94%, 20%)',
  },
  accent4: {
    100: 'hsl(42, 87%, 55%)',
    200: 'hsl(48, 100%, 88%)',
    300: 'hsl(36, 77%, 49%)',
    400: 'hsl(48, 95%, 76%)',
    500: 'hsl(29, 80%, 44%)',
    600: 'hsl(48, 94%, 68%)',
    700: 'hsl(22, 82%, 39%)',
    800: 'hsl(44, 92%, 63%)',
    900: 'hsl(15, 86%, 30%)',
  },
  gray: {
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
};

const darkPalette = {
  ...lightPalette,
};

const appTheme = () => {
  if (state.isDarkMode) {
    return readonly({
      ...darkTheme,
      editor: editorDarkTheme,
      colors: darkColors,
      tags: tagsDarkTheme,
      tables: tablesDarkTheme,
      charts: chartsDarkTheme,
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
    editor: editorLightTheme,
    colors: lightColors,
    tags: tagsLightTheme,
    tables: tablesLightTheme,
    charts: chartsLightTheme,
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
  mapFromValueToIdForTag,
};
