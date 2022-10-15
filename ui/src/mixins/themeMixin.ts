/* eslint-disable no-unused-vars */
import { defineComponent } from 'vue';

import showdown from 'showdown';
import theme from '@/global/theme';
import layout from '@/global/layout';

export default defineComponent({
  data() {
    return {
      mixinMdStyle: {
        margin: 0,
        display: 'inline-block',
      },
      tagOpacity: 0.25,
      tableCellOpacity: 0.08,
      softOpacity: 0.16,
      hoverOpacity: 0.16,
      activeOpacity: 0.24,
      chartOpacity: 0.3,
    };
  },
  computed: {
    appTheme() {
      return theme.appTheme();
    },
    mixinWidthStyle() {
      return {
        width: '100%',
      };
    },
    widthWithSidebar() {
      return {
        width: '100vw',
      };
    },
  },
  methods: {
    mdToHtml(str) {
      return new showdown.Converter().makeHtml(str);
    },
    rgbWithOpacity(rgb, opacity) {
      if (rgb.includes('rgb')) return rgb.replace(')', `, ${opacity})`).replace('rgb', 'rgba');
      if (rgb.includes('hsl')) return rgb.replace(')', `, ${opacity})`).replace('hsl', 'hsla');
      return rgb;
    },
    removeOpacity(rgba) {
      return `${rgba.replace('rgba', 'rgb').split(', ').slice(0, 3).join(', ')})`;
    },
    softenColors(colorDict) {
      const tempDict = { ...colorDict };
      Object.keys(tempDict).forEach((k, i) => {
        tempDict[k] = this.rgbWithOpacity(tempDict[k], this.softOpacity);
      });

      return tempDict;
    },
    getHoverColorDictFromBaseDict(colorDict) {
      const { type, level } = colorDict;
      let newLevel = level;
      if (level === 0) newLevel = 50;
      else if (level === 50) newLevel = 100;
      else newLevel = Math.min(level + 100, 900);
      return { type, level: newLevel };
    },
    getActiveColorDictFromBaseDict(colorDict) {
      const { type, level } = colorDict;
      let newLevel = level;
      if (level === 0) newLevel = 100;
      else if (level === 50) newLevel = 200;
      else newLevel = Math.min(level + 200, 900);
      return { type, level: newLevel };
    },
    getContrastColorDictFromBaseDict(colorDict) {
      const { level } = colorDict;
      if (level >= 300) return { type: 'neutral', level: 0 };
      return { type: 'neutral', level: 900 };
    },
    getSubtitleColorDictFromBaseDict(colorDict) {
      const { level } = colorDict;
      if (level >= 300) return { type: 'neutral', level: 100 };
      return { type: 'neutral', level: 400 };
    },
    getContrastMutedColorDictFromBaseDict(colorDict) {
      const { level } = colorDict;
      if (level >= 300) return { type: 'neutral', level: 300 };
      return { type: 'neutral', level: 300 };
    },
    getContrastCloseColorDictFromBaseDict(colorDict) {
      const { type, level } = colorDict;
      if (level >= 300) return { type, level: level - 100 };
      return { type, level: level === 50 ? 100 : level + 100 };
    },
    getColorFromDict(colorDict) {
      const { type, level } = colorDict;
      return this.appTheme.palette[type][level];
    },
    // given rgb1 and rgb2 and fraction
    // rgb1 and rgb2 are of form rgb(1, 2, 3)
    // calcualte a new rgb value that is `fraction` distance between rgb1 and rgb2
    // if fraction = 1, result should be rgb2
    // if fraction = 0, result should be rgb1
    twoToneRgbMapping(rgb1, rgb2, fraction) {
      const rgb1List = rgb1.slice(4, -1).split(', ');
      const rgb2List = rgb2.slice(4, -1).split(', ');

      if (rgb1List.length !== 3 || rgb2List.length !== 3) return '';

      const startColor = {
        red: parseInt(rgb1List[0], 10),
        green: parseInt(rgb1List[1], 10),
        blue: parseInt(rgb1List[2], 10),
      };
      const endColor = {
        red: parseInt(rgb2List[0], 10),
        green: parseInt(rgb2List[1], 10),
        blue: parseInt(rgb2List[2], 10),
      };

      let diffRed = endColor.red - startColor.red;
      let diffGreen = endColor.green - startColor.green;
      let diffBlue = endColor.blue - startColor.blue;

      diffRed = (diffRed * fraction) + startColor.red;
      diffGreen = (diffGreen * fraction) + startColor.green;
      diffBlue = (diffBlue * fraction) + startColor.blue;

      return `rgb(${diffRed}, ${diffGreen}, ${diffBlue})`;
    },
  },
});
