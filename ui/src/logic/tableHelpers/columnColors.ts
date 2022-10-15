/* eslint-disable max-len */

import type { colorConfig } from './tables';

export const monoColors = (context) => {
  const colors: colorConfig[] = [];
  Object.entries(context.appTheme.colors).forEach(([k, v]) => {
    if (k !== 'gray' && k !== 'purple') {
      colors.push({
        name: k,
        hex: v as string,
        id: `1_${k}`,
      });
    }
  });

  // Add the default option
  // colors.unshift({
  //   name: 'None',
  //   hex: context.appTheme.palette.neutral[0],
  //   id: 'none',
  // });

  return colors;
};

export const twoTones = (context) => {
  const result = [
    {
      name: 'Blue & orange',
      colors: [context.appTheme.colors.blue, context.appTheme.colors.orange],
      id: '2_blue_orange',
    },
    {
      name: 'Green & yellow',
      colors: [context.appTheme.colors.green, context.appTheme.colors.yellow],
      id: '2_green_yellow',
    },
    {
      name: 'Green & red',
      colors: [context.appTheme.colors.green, context.appTheme.colors.red],
      id: '2_green_red',
    },
  ];
  return result;
};

export const threeTones = (context) => {
  let neutralColor = 'white';
  if (context.appTheme.name === 'dark') {
    neutralColor = 'black';
  }

  return [
    {
      name: 'Green, yellow & red',
      colors: [context.appTheme.colors.green, context.appTheme.colors.yellow, context.appTheme.colors.red],
      id: '3_green_yellow_red',
    },
    {
      name: `Blue, ${neutralColor} & red`,
      colors: [context.appTheme.colors.blue, context.appTheme.palette.neutral[0], context.appTheme.colors.red],
      id: '3_blue_neutral_red',
    },
  ];
};

export const getColorFromId = (context, id) => {
  let temp;
  if (id.startsWith('1')) {
    temp = monoColors(context).filter((x) => x.id === id);
    if (temp.length === 0) return '';
    return [temp[0].hex];
  }
  if (id.startsWith('2')) {
    temp = twoTones(context).filter((x) => x.id === id);
    if (temp.length === 0) return '';
    return temp[0].colors;
  }
  if (id.startsWith('3')) {
    temp = threeTones(context).filter((x) => x.id === id);
    if (temp.length === 0) return '';
    return temp[0].colors;
  }
  return '';
};
