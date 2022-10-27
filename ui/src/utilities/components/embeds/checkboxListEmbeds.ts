/* eslint-disable import/prefer-default-export */

export const configPaneSkaffold = [
  {
    title: 'View',
    items: [
      {
        type: 'tableViewSwitcher',
        id: 'tableViewSwitcher',
        value: null,
        selectedId: 'list',
        options: [],
      },
    ],
  },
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
        isRequired: true,
      },
      {
        type: 'keyValue',
        label: 'Details',
        id: 'contentDetails',
        value: null,
        selectedId: null,
        dataId: null,
        options: [],
        isRequired: false,
      },
      {
        type: 'keyValue',
        label: 'Caption',
        id: 'contentCaption',
        value: null,
        selectedId: null,
        dataId: null,
        options: [],
        isRequired: false,
      },
      {
        type: 'keyValue',
        label: 'Image',
        id: 'contentImage',
        value: null,
        selectedId: null,
        dataId: null,
        isRequired: false,
      },
      {
        type: 'keyValue',
        label: 'Checkbox',
        id: 'contentCheckbox',
        value: null,
        selectedId: null,
        dataId: null,
        isRequired: false,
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
        label: 'Padding',
        id: 'padding',
        value: null,
        selectedId: null,
        options: [],
        isRequired: true,
      },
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
  // {
  //   title: 'Border Radius',
  //   items: [
  //     {
  //       type: 'borderRadius',
  //       id: 'borderRadius',
  //       value: null,
  //       selectedId: 'friendly',
  //       options: [],
  //       isRequired: true,
  //     },
  //   ],
  // },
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
  contentCheckbox: {
    id: 'contentCheckbox',
    value: null,
    selectedId: null,
  },
  // borderRadius: {
  //   id: 'borderRadius',
  //   value: null,
  //   selectedId: 'friendly',
  // },
  padding: {
    id: 'padding',
    value: null,
    selectedId: 'none',
  },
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
    selectedId: 'list',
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
