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
        isRequired: false,
      },
      {
        type: 'keyValue',
        label: 'Background',
        id: 'background',
        value: null,
        selectedId: 'primary 500',
        options: [],
        isRequired: true,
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
        isRequired: false,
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
        isRequired: true,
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
        isRequired: true,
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
        selectedId: 'regular_confetti',
        options: [],
        isRequired: false,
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
    selectedId: 'regular_confetti',
  },
};

export const defaultDimensions = {
  desktop: {
    normal: {
      width: 6,
      height: 2,
    },
    dense: {
      width: 12,
      height: 4,
    },
  },
  laptop: {
    normal: {
      width: 6,
      height: 2,
    },
    dense: {
      width: 12,
      height: 4,
    },
  },
  tablet: {
    normal: {
      width: 3,
      height: 1,
    },
    dense: {
      width: 6,
      height: 2,
    },
  },
  mobile: {
    normal: {
      width: 3,
      height: 1,
    },
    dense: {
      width: 6,
      height: 2,
    },
  },
};
