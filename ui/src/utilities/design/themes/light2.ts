// palette 8 from refactoring ui
const palette = {
  primary: {
    50: 'hsl(202, 100%, 95%)',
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
    50: 'hsl(171, 82%, 94%)',
    100: 'hsl(172, 97%, 88%)',
    200: 'hsl(174, 96%, 78%)',
    300: 'hsl(176, 87%, 67%)',
    400: 'hsl(178, 78%, 57%)',
    500: 'hsl(180, 77%, 47%)',
    600: 'hsl(182, 85%, 39%)',
    700: 'hsl(184, 90%, 34%)',
    800: 'hsl(186, 91%, 29%)',
    900: 'hsl(188, 91%, 23%)',
  },
  accent2: {
    50: 'hsl(24, 100%, 93%)',
    100: 'hsl(22, 100%, 85%)',
    200: 'hsl(20, 100%, 77%)',
    300: 'hsl(18, 100%, 70%)',
    400: 'hsl(16, 94%, 61%)',
    500: 'hsl(14, 89%, 55%)',
    600: 'hsl(12, 86%, 47%)',
    700: 'hsl(10, 93%, 40%)',
    800: 'hsl(8, 92%, 35%)',
    900: 'hsl(6, 96%, 26%)',
  },
  accent3: {
    50: 'hsl(360, 100%, 95%)',
    100: 'hsl(360, 100%, 87%)',
    200: 'hsl(360, 100%, 80%)',
    300: 'hsl(360, 91%, 69%)',
    400: 'hsl(360, 83%, 62%)',
    500: 'hsl(356, 75%, 53%)',
    600: 'hsl(354, 85%, 44%)',
    700: 'hsl(352, 90%, 35%)',
    800: 'hsl(350, 94%, 28%)',
    900: 'hsl(348, 94%, 20%)',
  },
  accent4: {
    50: 'hsl(49, 100%, 96%)',
    100: 'hsl(48, 100%, 88%)',
    200: 'hsl(48, 95%, 76%)',
    300: 'hsl(48, 94%, 68%)',
    400: 'hsl(44, 92%, 63%)',
    500: 'hsl(42, 87%, 55%)',
    600: 'hsl(36, 77%, 49%)',
    700: 'hsl(29, 80%, 44%)',
    800: 'hsl(22, 82%, 39%)',
    900: 'hsl(15, 86%, 30%)',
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
  supporting: {},
};

palette.success = { ...palette.accent1 };
palette.danger = { ...palette.accent3 };
palette.warning = { ...palette.accent4 };
palette.supporting = { ...palette.accent2 };

const paletteExtensions = {
  mainBackground: palette.neutral[0],
  hoverBackground: palette.neutral[50],
  subtitleText: palette.neutral[300],
  buttonBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.1) 0px 2px 4px',
  inputBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px inset',
  popupBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
  modalBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
};

// this is used in the theme switcher - name should be user friendly
// like moss, neptune, light, dark
const paletteRepresentation = {
  id: 'light2',
  name: 'Palette 8',
};

export default {
  palette,
  paletteExtensions,
  paletteRepresentation,
};
