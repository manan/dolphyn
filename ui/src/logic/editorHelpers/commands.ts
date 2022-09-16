/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */

import * as constants from '@/utilities/constants';
import * as helpers from '@/helpers/commonFunctions';
import * as blocks from '@/utilities/blocks';
import * as commandWindow from '@/utilities/commandWindow';

// import { cursorRectInWindow } from '@/helpers/commonFunctions';
// import * as outputFunctions from './outputFunctions';
import * as codeBlockFunctions from './codeBlockFunctions';
import * as embeds from './embeds';

export const saveBlock = (context, block) => {
  const componentData = {
    wantsFocus: true,
    block,
  };

  // const absCursorRect = context.selectionMenuContext.coords;
  const absCursorRect = block.coords;

  const component = {
    name: 'SaveBlock',
    props: componentData,
  };

  context.showPopup(component, absCursorRect, 400);
};

const extractDescriptionFromBlock = (page) => {
  const props = (page.metaData?.props ?? []);
  const keyNames = props.map((p) => (p?.key?.name ?? '').toLowerCase());
  const idx = keyNames.indexOf('description');
  if (idx === -1) return '';
  return props[idx]?.value ?? '';
};

const extractTagsFromBlock = (page) => {
  const props = (page.metaData?.props ?? []);
  const keyNames = props.map((p) => (p?.key?.name ?? '').toLowerCase());
  let idx = keyNames.indexOf('tags');
  if (idx === -1) {
    idx = keyNames.indexOf('use cases');
  }
  if (idx === -1) return '';
  return props[idx]?.value ?? '';
};

const extractDolphynBlocks = () => {
  const val = [...commandWindow.dataPreparation.subcommands, ...commandWindow.classifiers.subcommands, ...commandWindow.regressors.subcommands];
  return val.map((v) => ({ ...v, iconPath: v.icon, pageId: v.eventName }));
};

export const importBlock = async (context) => {
  // await context.$store.dispatch('blocks/fetchAllBlocks');
  let allBlocks = context.allComponents('block');
  allBlocks = allBlocks.map((x) => ({
    pageId: x.pageId,
    pageType: x.pageType,
    pageSubtype: x.pageSubtype,
    iconPath: x.iconPath,
    title: x.properties.title === '' ? 'Untitled' : x.properties.title,
    description: extractDescriptionFromBlock(x),
    tags: extractTagsFromBlock(x),
    ownerId: x.ownerId,
    metaData: x.metaData ?? { props: [] },
  }));

  const dolphynBlocks = extractDolphynBlocks();
  allBlocks = [...allBlocks, ...dolphynBlocks];

  const componentData = {
    context: 'ImportBlock',
    sectionList: [{ title: 'Blocks', items: allBlocks }],
    dontStealFocus: false,
    wantsFocus: true,
  };
  const absCursorRect = context.slashHelperContext.coords;

  const customOffset = {
    left: '50%',
  };

  const component = {
    name: 'ContextListDatabaseView',
    props: componentData,
  };

  context.showPopup(component, absCursorRect, 320, customOffset);
};

export const createDataFrame = async (context) => {
  let allDataList = context.allComponents('data');
  allDataList = allDataList.filter((x) => x.pageSubtype === constants.DATA_CONFIG_FILE_UPLOAD);
  allDataList = allDataList.map((x) => ({
    pageId: x.pageId,
    pageType: x.pageType,
    pageSubtype: x.pageSubtype,
    iconPath: x.iconPath,
    name: x.properties.title === '' ? 'Untitled' : x.properties.title,
  }));

  const sectionList = [
    {
      title: 'From CSV',
      items: allDataList,
    },
  ];

  const componentData = {
    context: 'DataFrame',
    dontStealFocus: true,
    sectionList,
  };

  const items = context.varDataFrameList.map((x) => ({
    name: x.name,
    pageId: `_${x.name}`,
    iconPath: 'icon-heading-dataframe',
  }));
  if (context.varDataFrameList.length > 0) {
    sectionList.splice(0, 0, {
      title: 'Data Frames',
      items,
    });
  }
  componentData.sectionList = sectionList;
  const absCursorRect = context.slashHelperContext.coords;

  const customOffset = {
    left: '50%',
  };

  const component = {
    name: 'ContextList',
    props: componentData,
  };

  context.showPopup(component, absCursorRect, 320, customOffset);
};

export const createModel = (context) => {
  const componentData = { wantsFocus: true };
  const absCursorRect = context.slashHelperContext.coords;

  const component = {
    name: 'SaveModel',
    props: componentData,
  };

  context.showPopup(component, absCursorRect, 300);
};

export const createChart = async (context) => {
  let allDataList = context.allComponents('data');
  allDataList = allDataList.filter((x) => x.pageSubtype === constants.DATA_CONFIG_FILE_UPLOAD);
  allDataList = allDataList.map((x) => ({
    pageId: x.pageId,
    pageType: x.pageType,
    pageSubtype: x.pageSubtype,
    iconPath: x.iconPath,
    name: x.properties.title === '' ? 'Untitled' : x.properties.title,
  }));

  const sectionList = [
    {
      title: 'Data',
      items: allDataList,
    },
  ];

  const componentData = {
    context: 'Chart',
    dontStealFocus: true,
    sectionList,
  };

  const items = context.varDataFrameList.map((x) => ({
    name: x.name,
    pageId: `_${x.name}`,
    iconPath: 'icon-heading-dataframe',
  }));
  if (context.varDataFrameList.length > 0) {
    sectionList.splice(0, 0, {
      title: 'Data Frames',
      items,
    });
  }
  componentData.sectionList = sectionList;
  const absCursorRect = context.slashHelperContext.coords;

  const customOffset = {
    left: '50%',
  };

  const component = {
    name: 'ContextList',
    props: componentData,
  };

  context.showPopup(component, absCursorRect, 320, customOffset);
};

export const addSeedCodeBlock = (context, name) => {
  const codeForBlock = blocks.seedCodeBlocks[name].fullCode;
  const { id, currPos } = context.slashHelperContext;
  context.emitter.emit('add-code-to-editor', { id, code: codeForBlock, pos: Math.max(currPos - 1 ?? 0, 0) });
};

export const connectData = async (context, command) => {
  const commandType = commandWindow.getDataCommandType(command);
  let allDataList = context.allComponents('data');
  allDataList = allDataList.filter((x) => x.pageSubtype === commandType);
  allDataList = allDataList.map((x) => ({
    pageId: x.pageId,
    pageType: x.pageType,
    pageSubtype: x.pageSubtype,
    iconPath: (x.iconPath ?? '') === '' ? helpers.getIconForTypeAndSubType(x.pageType, x.pageSubtype) : x.iconPath,
    name: (x.properties?.title ?? '') === '' ? 'Untitled' : x.properties.title,
  }));

  // console.log(allDataList[0].iconPath, allDataList[0].pageType, allDataList[0].pageSubtype);

  if (allDataList.length === 0) {
    // jiust drop in a new component instaed
    await embeds.createData(context, commandType);
    return;
  }
  const componentData = {
    context: 'ConnectData',
    sectionList: [{ title: commandType, items: allDataList }],
    dontStealFocus: true,
  };

  const absCursorRect = context.slashHelperContext.coords;

  const customOffset = {
    left: '50%',
  };

  const component = {
    name: 'ContextList',
    props: componentData,
  };

  context.showPopup(component, absCursorRect, 320, customOffset);
};

export const parameterize = (context) => {
  const selection = context.editor.getSelection();

  const from = context.editor.getCursor('from');
  context.editor.replaceSelection('');
  codeBlockFunctions.addBookmark(context, selection, from);

  // add the same bookmark to all matched strings
  // codeBlockFunctions.addBookmarkForMatchedString(context, selection, from);

  codeBlockFunctions.addRowToCodeBlockPageConfig(context, selection, selection);
};
