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
        id: 'contentCaption',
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
  contentTitle: {
    id: 'contentTitle',
    value: null,
    selectedId: null,
  },
  contentDetails: {
    id: 'contentDetails',
    value: null,
    selectedId: null,
  },
  contentCaption: {
    id: 'contentCaption',
    value: null,
    selectedId: null,
  },
  contentImage: {
    id: 'contentImage',
    value: null,
    selectedId: null,
  },
  borderRadius: {
    id: 'borderRadius',
    value: null,
    selectedId: 'friendly',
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
