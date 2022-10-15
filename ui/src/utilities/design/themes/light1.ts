// palette 20 from refactoring ui
const palette = {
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
  id: 'light1',
  name: 'Palette 20',
};

export default {
  palette,
  paletteExtensions,
  paletteRepresentation,
};
