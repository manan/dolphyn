// palette 20 from refactoring ui
const palette = {
  primary: {
    50: 'hsl(195, 100%, 95%)',
    100: 'hsl(195, 100%, 85%)',
    200: 'hsl(195, 97%, 75%)',
    300: 'hsl(196, 94%, 67%)',
    400: 'hsl(197, 92%, 61%)',
    500: 'hsl(199, 84%, 55%)',
    600: 'hsl(201, 79%, 46%)',
    700: 'hsl(202, 83%, 41%)',
    800: 'hsl(203, 87%, 34%)',
    900: 'hsl(204, 96%, 27%)',
  },
  accent1: {
    50: 'hsl(341, 100%, 95%)',
    100: 'hsl(338, 100%, 86%)',
    200: 'hsl(336, 100%, 77%)',
    300: 'hsl(334, 86%, 67%)',
    400: 'hsl(330, 79%, 56%)',
    500: 'hsl(328, 85%, 46%)',
    600: 'hsl(326, 90%, 39%)',
    700: 'hsl(324, 93%, 33%)',
    800: 'hsl(322, 93%, 27%)',
    900: 'hsl(320, 100%, 19%)',
  },
  accent2: {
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
  accent3: {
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
  accent4: {
    50: 'hsl(152, 68%, 96%)',
    100: 'hsl(154, 75%, 87%)',
    200: 'hsl(156, 73%, 74%)',
    300: 'hsl(158, 58%, 62%)',
    400: 'hsl(160, 51%, 49%)',
    500: 'hsl(162, 63%, 41%)',
    600: 'hsl(164, 71%, 34%)',
    700: 'hsl(166, 72%, 28%)',
    800: 'hsl(168, 80%, 23%)',
    900: 'hsl(170, 97%, 15%)',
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
    1000: 'hsl(210, 24%, 0%)',
  },
  success: {},
  danger: {},
  warning: {},
  supporting: {},
};

palette.success = { ...palette.accent4 };
palette.danger = { ...palette.accent2 };
palette.warning = { ...palette.accent3 };
palette.supporting = { ...palette.accent1 };

const paletteExtensions = {
  subtitleText: palette.neutral[300],
  buttonBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.1) 0px 2px 4px',
  inputBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px inset',
  popupBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
  modalBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
};

// this is used in the theme switcher - name should be user friendly
// like moss, neptune, light, dark
const paletteRepresentation = {
  id: 'light3',
  name: 'Palette 9',
};

export default {
  palette,
  paletteExtensions,
  paletteRepresentation,
};
