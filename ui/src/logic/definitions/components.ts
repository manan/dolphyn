/* eslint-disable max-len */
import store from '@/store/index';

export const getPage = (id) => store.getters['modernPages/pageObject'](id);

export const isRichText = (page) => page?.pageSubtype === 'md';

export const isCallout = (page) => isRichText(page) && page.properties?.outputs?.textType === 'callout';

export const isInput = (page) => page?.pageSubtype === 'inputParameter';

export const isInputDropdown = (page) => page?.properties?.outputs?.inputParameter?.parameterId === 'dropdown';

export const isInputText = (page) => page?.properties?.outputs?.inputParameter?.parameterId === 'text';

export const isInputNumeric = (page) => page?.properties?.outputs?.inputParameter?.parameterId === 'numeric';

export const isInputMultiSelect = (page) => page?.properties?.outputs?.inputParameter?.parameterId === 'multiselect';

export const isInputFileUpload = (page) => page?.properties?.outputs?.inputParameter?.parameterId === 'fileupload';

export const isTable = (page) => page?.properties?.outputs?.data?.view === 'table';

export const isChart = (page) => page?.properties?.outputs?.data?.view === 'chart';

export const isActionButton = (page) => page?.pageSubtype === 'actionButton';

export const isListEmbed = (page) => page?.pageSubtype === 'list';

export const isCardEmbed = (page) => page?.pageSubtype === 'card';

export const isCheckboxListEmbed = (page) => page?.pageSubtype === 'checkbox';

export const isTileEmbed = (page) => page?.pageSubtype === 'tile';

export const isTableView = (page) => isListEmbed(page) || isCardEmbed(page) || isCheckboxListEmbed(page) || isTileEmbed(page);
