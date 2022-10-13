/* eslint-disable import/prefer-default-export */

export const configPaneSkaffold = [
  {
    title: 'Basic',
    items: [
      {
        type: 'keyValue',
        label: 'Text',
        id: 'content',
        value: 'ok',
      },
      {
        type: 'keyValue',
        label: 'Background',
        id: 'background',
        value: null,
        selectedId: 'primary 500',
        options: [],
      },
    ],
  },
  {
    title: 'Icon',
    items: [
      {
        type: 'icons',
        id: 'icons',
        value: null,
        selectedId: '',
        options: [],
      },
    ],
  },
  {
    title: 'Border Radius',
    items: [
      {
        type: 'borderRadius',
        id: 'borderRadius',
        value: null,
        selectedId: 'friendly',
        options: [],
      },
    ],
  },
  {
    title: 'Display',
    items: [
      {
        type: 'buttonStates',
        id: 'buttonStates',
        value: null,
        selectedId: 'filled',
        options: [],
      },
    ],
  },
  {
    title: 'Action',
    items: [
      {
        type: 'actions',
        id: 'actions',
        value: null,
        selectedId: 'confetti',
        options: [],
      },
    ],
  },
];

export const defaultConfig = {
  background: {
    id: 'background',
    value: '',
    selectedId: 'primary 500',
  },
  content: {
    id: 'content',
    value: 'Build Faces!',
  },
  icons: {
    id: 'icons',
    value: null,
    selectedId: '',
  },
  borderRadius: {
    id: 'borderRadius',
    value: null,
    selectedId: 'friendly',
  },
  buttonStates: {
    id: 'buttonStates',
    value: null,
    selectedId: 'filled',
  },
  actions: {
    id: 'actions',
    value: null,
    selectedId: 'confetti',
  },
};

export const defaultDimensions = {
  desktop: {
    normal: {

    },
    dense: {

    },
  },
  laptop: {
    normal: {

    },
    dense: {

    },
  },
  tablet: {
    normal: {

    },
    dense: {

    },
  },
  mobile: {
    normal: {

    },
    dense: {

    },
  },
};
