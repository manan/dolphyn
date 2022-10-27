/* eslint-disable import/prefer-default-export */

export const configPaneSkaffold = [
  {
    title: 'View',
    items: [
      {
        type: 'tableViewSwitcher',
        id: 'tableViewSwitcher',
        value: null,
        selectedId: 'tile',
        options: [],
      },
    ],
  },
  {
    title: 'Content',
    items: [
      {
        type: 'keyValue',
        label: 'Image',
        id: 'contentImage',
        value: null,
        selectedId: null,
        dataId: null,
        isRequired: false,
        options: [],
      },
      {
        type: 'keyValue',
        label: 'Title',
        id: 'contentTitle',
        value: null,
        selectedId: null,
        dataId: null,
        isRequired: true,
        options: [],
      },
      {
        type: 'keyValue',
        label: 'Details',
        id: 'contentDetails',
        value: null,
        selectedId: null,
        dataId: null,
        isRequired: false,
        options: [],
      },
    ],
  },
  // {
  //   title: 'Color',
  //   items: [
  //     {
  //       type: 'keyValue',
  //       label: 'Background',
  //       id: 'background',
  //       value: null,
  //       selectedId: 'primary 500',
  //       options: [],
  //       isRequired: true,
  //     },
  //   ],
  // },
  {
    title: 'Design',
    items: [
      {
        type: 'keyValue',
        label: 'Orientation',
        id: 'orientation',
        value: null,
        selectedId: null,
        options: [],
        isRequired: true,
      },
      {
        type: 'keyValue',
        label: 'Tiles per row',
        id: 'tilesPerRow',
        value: null,
        isRequired: true,
        constraints: {
          min: 1,
          max: 4,
        },
        valueType: 'range',
      },
      {
        type: 'keyValue',
        label: 'Aspect Ratio',
        id: 'aspectRatio',
        value: null,
        selectedId: null,
        options: [],
        isRequired: true,
      },
      {
        type: 'keyValue',
        label: 'Text Position',
        id: 'textPosition',
        value: null,
        selectedId: null,
        options: [],
        isRequired: true,
      },
      // {
      //   type: 'keyValue',
      //   label: 'Padding',
      //   id: 'padding',
      //   value: null,
      //   selectedId: null,
      //   options: [],
      //   isRequired: true,
      // },
      {
        type: 'keyValue',
        label: 'Scroll',
        id: 'scroll',
        value: null,
        selectedId: null,
        options: [],
        isRequired: true,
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
    title: 'Overlays',
    items: [
      {
        type: 'keyValue',
        label: 'Button',
        id: 'overlayButton',
        value: null,
        selectedId: null,
        options: [],
        isRequired: false,
      },
      {
        type: 'keyValue',
        label: 'Tag',
        id: 'overlayTag',
        value: null,
        isRequired: false,
      },
      {
        type: 'keyValue',
        label: 'Avatar',
        id: 'overlayAvatar',
        value: null,
        isRequired: false,
      },
      {
        type: 'keyValue',
        label: 'Avatar Text',
        id: 'overlayAvatarText',
        value: null,
        isRequired: false,
      },
      {
        type: 'keyValue',
        label: 'Caption',
        id: 'overlayCaption',
        value: null,
        isRequired: false,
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
        selectedId: null,
        options: [],
        isRequired: true,
      },
    ],
  },
];

export const defaultConfig = {
  // background: {
  //   id: 'background',
  //   value: '',
  //   selectedId: 'primary 500',
  // },
  contentImage: {
    id: 'contentImage',
    value: null,
    selectedId: null,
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
  tilesPerRow: {
    id: 'tilesPerRow',
    value: null,
  },
  orientation: {
    id: 'orientation',
    value: null,
    selectedId: 'vertical',
  },
  aspectRatio: {
    id: 'aspectRatio',
    value: null,
    selectedId: '1',
  },
  textPosition: {
    id: 'textPosition',
    value: null,
    selectedId: 'below',
  },
  overlayButton: {
    id: 'overlayButton',
    value: null,
    selectedId: null,
  },
  overlayTag: {
    id: 'overlayTag',
    value: null,
  },
  overlayAvatar: {
    id: 'overlayAvatar',
    value: null,
    selectedId: null,
  },
  overlayAvatarText: {
    id: 'overlayAvatarText',
    value: null,
  },
  overlayCaption: {
    id: 'overlayCaption',
    value: null,
  },
  borderRadius: {
    id: 'borderRadius',
    value: null,
    selectedId: 'friendly',
  },
  // padding: {
  //   id: 'padding',
  //   value: null,
  //   selectedId: 'none',
  // },
  scroll: {
    id: 'scroll',
    value: null,
    selectedId: 'container',
  },
  actions: {
    id: 'actions',
    value: null,
    selectedId: null,
  },
  tableViewSwitcher: {
    id: 'tableViewSwitcher',
    value: null,
    selectedId: 'card',
  },
};

export const defaultDimensions = {
  desktop: {
    normal: {
      width: 10,
      height: 10,
    },
    dense: {
      width: 20,
      height: 20,
    },
  },
  laptop: {
    normal: {
      width: 10,
      height: 10,
    },
    dense: {
      width: 20,
      height: 20,
    },
  },
  tablet: {
    normal: {
      width: 5,
      height: 5,
    },
    dense: {
      width: 10,
      height: 10,
    },
  },
  mobile: {
    normal: {
      width: 6,
      height: 4,
    },
    dense: {
      width: 12,
      height: 8,
    },
  },
};
