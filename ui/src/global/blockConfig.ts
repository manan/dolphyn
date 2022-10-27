/* eslint-disable max-len */
/* eslint-disable arrow-body-style */
/* eslint-disable no-unneeded-ternary */
/* eslint-disable func-names */
import { reactive, readonly } from 'vue';
import * as iconUtils from '@/utilities/icons';
import * as emojiUtils from '@/utilities/emojis';
import * as componentUtils from '@/utilities/components';

import theme from './theme';

const appTheme = theme.appTheme();

const allowedLevelsForColors = [700, 500, 400, 300, 100];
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

const addSpacesToIconName = (name) => name.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
const getIconRepresentationFromId = (id) => addSpacesToIconName(id).slice(0, -4);
const getEmojiRepresentationFromId = (id) => emojiUtils.allEmojiObjects.filter((obj) => obj.id === id)[0]?.name ?? '';
const getEmojiValueFromId = (id) => emojiUtils.allEmojis[id];

const state = reactive({
  options: {
    colors: getColorConfig(),
    background: getColorConfig(),
    icons: iconUtils.allIconObjects,
    emojis: emojiUtils.allEmojiObjects,
    borderRadius: [
      {
        id: 'friendly',
        label: 'Friendly',
        value: '4px',
      },
      {
        id: 'playful',
        label: 'Playful',
        value: '8px',
      },
      {
        id: 'bubble',
        label: 'Bubble',
        value: '16px',
      },
    ],
    textPosition: [
      {
        id: 'below',
        label: 'Below',
        name: 'Below',
        value: 'below',
      },
      {
        id: 'overlay',
        label: 'Overlay',
        name: 'Overlay',
        value: 'overlay',
      },
    ],
    padding: [
      {
        id: 'none',
        label: 'None',
        name: 'None',
        value: '0px',
      },
      {
        id: 'standard',
        label: 'Standard',
        name: 'Standard',
        value: '8px',
      },
      {
        id: 'loose',
        label: 'Loose',
        name: 'Loose',
        value: '16px',
      },
    ],
    cardSize: [
      {
        id: 'full',
        label: 'Full Size',
        name: 'Full Size',
        value: 'full',
      },
      {
        id: 'half',
        label: 'Half Size',
        name: 'Half Size',
        value: 'half',
      },
    ],
    orientation: [
      {
        id: 'vertical',
        label: 'Vertical',
        name: 'Vertical',
        value: 'vertical',
        icon: 'icon-vertical.svg',
      },
      {
        id: 'horizontal',
        label: 'Horizontal',
        name: 'Horizontal',
        value: 'horizontal',
        icon: 'icon-horizontal.svg',
      },
    ],
    aspectRatio: [
      {
        id: '1',
        label: 'Square (1:1)',
        name: 'Square (1:1)',
        value: 1,
      },
      {
        id: '2',
        label: 'Wide (2:1)',
        name: 'Wide (2:1)',
        value: 2,
      },
      {
        id: '3',
        label: 'Extra Wide (3:1)',
        name: 'Extra Wide (3:1)',
        value: 3,
      },
      {
        id: '4',
        label: 'Narrow (1:2)',
        name: 'Narrow (1:2)',
        value: 0.5,
      },
    ],
    overlayButton: [
      {
        id: null,
        label: '-',
        name: '-',
        value: null,
      },
      {
        id: 'HeartIcon',
        label: 'Favourite',
        name: 'Favourite',
        value: 'HeartIcon',
      },
    ],
    scroll: [
      {
        id: 'page',
        label: 'Default',
        name: 'Default',
        value: 'page',
      },
      {
        id: 'container',
        label: 'Container',
        name: 'Container',
        value: 'container',
      },
    ],
    buttonStates: [
      {
        id: 'filled',
        label: 'Filled',
        value: 'solid',
      },
      {
        id: 'bordered',
        label: 'Bordered',
        value: 'outline',
      },
      {
        id: 'clear',
        label: 'Clear',
        value: 'clear',
      },
    ],
    actions: [
      {
        id: null,
        name: '--',
        icon: 'icon-zap.svg',
      },
      {
        id: 'regular_confetti',
        name: '🎊 Confetti',
        icon: 'icon-zap.svg',
      },
      {
        id: 'fireworks_confetti',
        name: '🎊 Fireworks',
        icon: 'icon-zap.svg',
      },
    ],
    tableViewSwitcher: [
      {
        id: 'list',
        name: 'List',
        label: 'List',
        icon: 'icon-list.svg',
        value: 'list',
      },
      {
        id: 'card',
        name: 'Cards',
        label: 'Cards',
        icon: 'icon-card.svg',
        value: 'card',
      },
      {
        id: 'tile',
        name: 'Tiles',
        label: 'Tiles',
        icon: 'icon-grid.svg',
        value: 'tile',
      },
      {
        id: 'checkbox',
        name: 'Checklist',
        label: 'Checklist',
        icon: 'icon-check-list.svg',
        value: 'checkbox',
      },
    ],
  },
  configs: componentUtils.componentConfigs,
});

export default {
  state: readonly(state),
  addSpacesToIconName,
  getIconRepresentationFromId,
  getEmojiRepresentationFromId,
  getEmojiValueFromId,
};
