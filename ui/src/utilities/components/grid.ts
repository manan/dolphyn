export const configPaneSkaffold = [
  {
    title: 'Basic',
    items: [
      {
        type: 'keyValue',
        label: 'Background',
        id: 'background',
        value: null,
        selectedId: 'neutral 0',
        options: [],
        isRequired: true,
      },
    ],
  },
];

export const defaultConfig = {
  background: {
    id: 'background',
    value: '',
    selectedId: 'neutral 0',
  },
};
