/* eslint-disable import/prefer-default-export */

export const configPaneSkaffold = [
  {
    title: 'Content',
    items: [
      {
        type: 'keyValue',
        label: 'Title',
        id: 'contentTitle',
        value: null,
        selectedId: null,
        dataId: null,
        options: [],
      },
      {
        type: 'keyValue',
        label: 'Details',
        id: 'contentDetails',
        value: null,
        selectedId: null,
        dataId: null,
        options: [],
      },
      {
        type: 'keyValue',
        label: 'Caption',
        id: 'contentDetails',
        value: null,
        selectedId: null,
        dataId: null,
        options: [],
      },
      {
        type: 'keyValue',
        label: 'Image',
        id: 'contentImage',
        value: null,
        selectedId: null,
        dataId: null,
        options: [],
      },
    ],
  },
  {
    title: 'Color',
    items: [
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
