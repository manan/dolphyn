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
  orange: {},
};

palette.success = { ...palette.accent1 };
palette.danger = { ...palette.accent3 };
palette.warning = { ...palette.accent4 };
palette.orange = { ...palette.accent2 };

const paletteExtensions = {
  mainBackground: palette.neutral[0],
  hoverBackground: palette.neutral[50],
  subtitleText: palette.neutral[300],
  buttonBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px, rgba(15, 15, 15, 0.1) 0px 2px 4px',
  inputBoxShadow: 'rgba(15, 15, 15, 0.1) 0px 0px 0px 1px inset',
  popupBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
  modalBoxShadow: 'rgba(30, 29, 30, 0.05) 0px 0px 0px 1px, rgba(30, 29, 30, 0.1) 0px 5px 10px, rgba(30, 29, 30, 0.2) 0px 15px 40px',
};

export default {
  palette,
  paletteExtensions,
};
