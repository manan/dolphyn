/* eslint-disable no-console */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */
/* eslint-disable max-len */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-unused-vars */
/* eslint-disable no-useless-return */

import { cloneDeep, sum, uniq } from 'lodash';
import * as helpers from '@/helpers/commonFunctions';

import commentIcon from '@/assets/icons/icon-comment.svg';
import trashIcon from '@/assets/icons/icon-trash.svg';
import duplicateIcon from '@/assets/icons/icon-duplicate.svg';
import copyLinkIcon from '@/assets/icons/icon-url.svg';
import plusIcon from '@/assets/icons/icon-plus.svg';
import expandIcon from '@/assets/icons/icon-expand.svg';
import turnIntoIcon from '@/assets/icons/icon-turn-into.svg';
import minimizeIcon from '@/assets/icons/icon-minimize.svg';

import * as componentHandlers from './componentHandlers';
import type { scrollOptionsType } from './editor';

export const isPaddingClick = (context, event) => {
  const element = context.$refs.modernEditor;
  const style = window.getComputedStyle(element, null);
  const pTop = parseInt(style.getPropertyValue('padding-top'), 10);
  const pRight = parseFloat(style.getPropertyValue('padding-right'));
  const pLeft = parseFloat(style.getPropertyValue('padding-left'));
  const pBottom = parseFloat(style.getPropertyValue('padding-bottom'));
  const width = element.offsetWidth;
  const height = element.offsetHeight;
  // console.log(`height of modern editor is ${height}`);
  const componentHeights = componentHandlers.getComponentHeights(context);
  // console.log(`height of components is ${sum(componentHeights)}`);
  const heightToUse = Math.min(height, sum(componentHeights));
  const x = parseFloat(event.offsetX);
  const y = parseFloat(event.offsetY);
  return !((x > pLeft && x < width - pRight) && (y > pTop && y < height - pBottom));
};

export const handleMouseUpOnModernEditor = async (context, event) => {
  // if (!isPaddingClick(context, event)) return;
  // const scrolledY = context.$parent.$el?.children[1]?.children[0]?.scrollTop ?? 0;
  // console.log(`inside handle click y-offset ${event.offsetY}, x-offset ${event.offsetX}, ${window.scrollY}, ${scrolledY}`);
  context.mousePressed = false;
  context.mousePressBeganAt = -1;

  if (context.ignoreClickOnModernEditor) {
    context.ignoreClickOnModernEditor = false;
    return;
  }

  // const dist = event.offsetY - context.paddingTop; // subtract padding top
  const dist = event.offsetY;
  const { blockId, index } = componentHandlers.getComponentThatMapsToClick(context, dist);

  // if click is mapped to the last cell - use the logic to determine if a new cell should be added underneath it
  // DONT add a new cell - if the last cell is a non empty rich text cell
  // otherwise add a new cell
  const blockPage = context.pageObject(blockId);
  const isRichText = blockPage?.pageType === 'embed' && blockPage?.pageSubtype === 'md' && blockPage?.properties?.outputs?.textType === 'text';
  const isRichTextEmpty = isRichText && ((blockPage?.properties?.outputs?.md?.content ?? [])[0]?.content ?? []).length === 0;
  if (index === (context.blocks.length - 1) && !isRichTextEmpty) {
    // add new code cell at the bottom
    if (!context.isFile) return;
    if (!context.canEdit) return;
    await context.addNewDefaultComponentAfter(index);
    return;
  }
};

export const handleMouseMoveOnModernEditor = (context, event) => {
  if (context.mousePressed) {
    // console.log('mouse pressed');
    return;
  }

  // check if event target is modernEditor - if not - this event is being handled by the generic block handler already - just return
  // we could have just stopped propagation on generic block mousemove handlers - but that messes with codemirror selection
  // that's why we are taking this long winded route
  if (!(context.$refs.modernEditor.isSameNode(event.target))) return;

  const dist = event.offsetY;
  const { blockId, index } = componentHandlers.getComponentThatMapsToClick(context, dist);
  // console.log(blockId, index);
  if (index >= context.blocks.length || index < 0) return;
  context.blockIdHover = blockId;
};

export const contextMenuByType = (blockType, blockSubtype) => {
  if (blockType === 'output') {
    const result = [
      {
        title: '',
        items: [
          {
            name: 'Duplicate',
            iconPath: duplicateIcon,
            id: 'duplicate',
          },
          {
            name: 'Delete',
            iconPath: trashIcon,
            id: 'delete',
          },
          // {
          //   name: 'Minimize/Expand',
          //   iconPath: 'icon-expand',
          //   id: 'minimize',
          // },
        ],
      },
    ];
    return result;
  }

  if (blockType === 'code') {
    const result = [
      {
        title: '',
        items: [
          {
            name: 'Duplicate',
            iconPath: duplicateIcon,
            id: 'duplicate',
          },
          {
            name: 'Copy text',
            iconPath: copyLinkIcon,
            id: 'copy',
          },
          {
            name: 'Delete',
            iconPath: trashIcon,
            id: 'delete',
          },
        ],
      },
      {
        title: '',
        items: [
          {
            name: 'Run code',
            iconPath: 'icon-runcode',
            id: 'run_this',
          },
          {
            name: 'Run from the top to this block',
            iconPath: 'icon-runcode',
            id: 'run_from_top_to_this',
          },
          {
            name: 'Run block to the bottom',
            iconPath: 'icon-runcode',
            id: 'run_from_this_to_bottom',
          },
        ],
      },
    ];
    return result;
  }

  if (blockType === 'embed' && blockSubtype === 'md') {
    const result = [
      {
        title: '',
        items: [
          {
            name: 'Duplicate',
            iconPath: duplicateIcon,
            id: 'duplicate',
          },
          {
            name: 'Turn to callout',
            iconPath: turnIntoIcon,
            id: 'switchRichTextType',
          },
          {
            name: 'Delete',
            iconPath: trashIcon,
            id: 'delete',
          },
        ],
      },
    ];
    return result;
  }

  if (blockType === 'block') {
    const result = [
      {
        title: '',
        items: [
          {
            name: 'Collapse',
            iconPath: minimizeIcon,
            id: 'collapse',
          },
          {
            name: 'Duplicate',
            iconPath: duplicateIcon,
            id: 'duplicate',
          },
          {
            name: 'Delete',
            iconPath: trashIcon,
            id: 'delete',
          },
        ],
      },
    ];
    return result;
  }

  if (blockType === 'multiple') {
    const result = [
      {
        title: '',
        items: [
          {
            name: 'Duplicate',
            iconPath: duplicateIcon,
            id: 'duplicate',
          },
          {
            name: 'Delete',
            iconPath: trashIcon,
            id: 'delete',
          },
          {
            name: 'Run code',
            iconPath: 'icon-runcode',
            id: 'run_this',
          },
        ],
      },
    ];
    return result;
  }

  if (blockType === 'data' || blockType === 'api') {
    const result = [
      {
        title: '',
        items: [
          {
            name: 'Duplicate',
            iconPath: duplicateIcon,
            id: 'duplicate',
          },
          {
            name: 'Remove from page',
            iconPath: trashIcon,
            id: 'delete',
          },
        ],
      },
    ];
    return result;
  }

  const result = [
    {
      title: '',
      items: [
        {
          name: 'Duplicate',
          iconPath: duplicateIcon,
          id: 'duplicate',
        },
        {
          name: 'Delete',
          iconPath: trashIcon,
          id: 'delete',
        },
      ],
    },
  ];
  return result;
};

export const handleContextMenuOnEditor = (context, event, index) => {
  if (!context.permissions.code.edit) return;

  const blockId = context.blocks[index];

  // check if this cell is part of any block selections
  const isCellSelected = context.blockSelections[index];

  let cellIdList: string[] = [];

  // if not, select this cell and deselect other cells - and set the cellIdList to this cell
  if (!isCellSelected) {
    // context.$store.dispatch('editor/resetBlockSelections');
    // context.blockSelections[index] = true;
    cellIdList.push(blockId);
  } else {
    // if yes, then set the cellIdList to list of block selections
    cellIdList = context.blocks.filter((x, idx) => context.blockSelections[idx]);
  }

  let blockType = context.pageObject(blockId)?.pageType ?? '';

  if (cellIdList.length >= 2) {
    blockType = 'multiple';
  }

  const blockSubtype = context.pageObject(blockId)?.pageSubtype ?? '';

  const contextList = contextMenuByType(blockType, blockSubtype);

  // if it is a rich text block, set the text of the switchRichTextType command dynamically
  if (blockSubtype === 'md') {
    const tempIdx = contextList[0].items.map((z) => z.id).indexOf('switchRichTextType');
    if (tempIdx >= 0) {
      if (context.pageObject(blockId)?.properties?.outputs?.textType === 'callout') {
        contextList[0].items[tempIdx].name = 'Turn to text';
      }
    }
  }

  // if it is a synced block, set the text and icon of the collapse command dynamically
  if (blockType === 'block') {
    const tempIdx = contextList[0].items.map((z) => z.id).indexOf('collapse');
    if (tempIdx >= 0) {
      if (context.pageObject(blockId)?.properties?.config?.isCollapsed) {
        contextList[0].items[tempIdx].name = 'Expand';
        contextList[0].items[tempIdx].iconPath = expandIcon;
      }
    }
  }

  contextList.unshift({
    title: '',
    items: [
      {
        name: 'Add a comment',
        iconPath: commentIcon,
        id: 'addComment',
      },
    ],
  });

  if (index >= 0) {
    contextList.unshift({
      title: '',
      items: [
        {
          name: 'Add block above',
          iconPath: plusIcon,
          id: 'addAbove',
        },
        {
          name: 'Add block below',
          iconPath: plusIcon,
          id: 'addBelow',
        },
      ],
    });
  }

  // let anchor = helpers.cursorRectInWindow(event.currentTarget.getBoundingClientRect());
  // anchor = helpers.cursorRectInWindow({ top: event.clientY, left: event.clientX });

  const anchor = helpers.cursorRectInWindow({ top: event.pageY, left: event.pageX });
  if (!anchor.tooCloseToBottom) {
    anchor.top -= 30;
  }
  anchor.left += 125;

  const componentData = {
    context: 'EditorRightClick',
    sectionList: contextList,
    originId: context.pageId,
    showTitle: false,
    cellIdList,
    contextMenuBlockId: blockId, // blockId on which click happened
    coords: anchor,
    wantsFocus: true,
    placeholder: 'Filter actions...',
    showColor: false,
    showToggle: false,
    // toggle: {
    //   title: 'Show in presentation mode',
    // },
    colorConfig: {},
  };

  if (context.pageObject(blockId)?.properties?.outputs?.textType === 'callout') {
    componentData.showColor = true;
    componentData.colorConfig = { colorId: context.pageObject(blockId)?.properties?.outputs?.bgColorId ?? 'blue' };
  }

  const component = {
    // name: 'ContextList',
    name: 'ContextListWithSecondaryMenu',
    props: componentData,
  };

  context.showPopup(component, anchor, 340);
};

export const showCommentInput = (context, pageX, pageY, blockId) => {
  if (!context.permissions.code.edit) return;

  // let anchor = helpers.cursorRectInWindow(event.currentTarget.getBoundingClientRect());
  // anchor = helpers.cursorRectInWindow({ top: event.clientY, left: event.clientX });

  const anchor = helpers.cursorRectInWindow({ top: pageY, left: pageX });
  if (!anchor.tooCloseToBottom) {
    anchor.top -= 30;
  }
  anchor.left += 125;

  const componentData = {
    context: 'EditorRightClick',
    sectionList: [],
    originId: context.pageId,
    showTitle: false,
    contextMenuBlockId: blockId, // blockId on which click happened
    coords: anchor,
    wantsFocus: true,
    placeholder: 'Add a comment',
    showColor: false,
    showToggle: false,
    // toggle: {
    //   title: 'Show in presentation mode',
    // },
    colorConfig: {},
  };

  if (context.pageObject(blockId)?.properties?.outputs?.textType === 'callout') {
    componentData.showColor = true;
    componentData.colorConfig = { colorId: context.pageObject(blockId)?.properties?.outputs?.bgColorId ?? 'blue' };
  }

  const component = {
    name: 'SaveComment',
    props: componentData,
  };

  context.showPopup(component, anchor, 340);
};
export const handleMouseUpOnGenericBlock = (context, event, idx) => {
  context.mousePressed = false;
  context.mousePressBeganAt = -1;
};

export const handleMouseDownOnGenericBlock = (context, event, idx) => {
  if (context.pageObject(context.blocks[idx])?.pageSubtype === 'table') return;
  context.mousePressed = true;
  context.mousePressBeganAt = idx;
};

export const getBeginningOfMousePress = (context) => {
  if (context.selectionMenuContext.selectedBlockId == null && context.mousePressBeganAt < 0) {
    return -1;
  }

  if (context.selectionMenuContext.selectedBlockId == null && context.mousePressBeganAt >= 0) {
    return context.mousePressBeganAt;
  }

  return componentHandlers.getIndexForBlock(context, context.selectionMenuContext.selectedBlockId);
};

export const handleScroll = (context, idx, scrollOptions: scrollOptionsType = { block: 'center', behavior: 'smooth' }) => {
  if (idx === -1) return;
  const el = context.itemRefs[idx]?.$el;
  if (el == null) return;
  const elDims = el.getBoundingClientRect();
  const modernEditorDims = context.$refs.modernEditor.parentElement.getBoundingClientRect();
  if (elDims.bottom >= modernEditorDims.bottom || elDims.top <= modernEditorDims.top) {
    el.scrollIntoView(scrollOptions);
  }
};

export const handleScrollForElement = (context, el, scrollOptions: scrollOptionsType = { block: 'center', behavior: 'smooth' }) => {
  if (el == null) return;
  const elDims = el.getBoundingClientRect();
  const modernEditorDims = context.$refs.modernEditor.parentElement.getBoundingClientRect();
  if (elDims.bottom >= modernEditorDims.bottom || elDims.top <= modernEditorDims.top) {
    el.scrollIntoView(scrollOptions);
  }
};

export const handleScrollSensitive = (context, idx, dist = 10, scrollOptions: scrollOptionsType = { block: 'center', behavior: 'smooth' }) => {
  if (idx === -1) return;
  const el = context.itemRefs[idx]?.$el;
  if (el == null) return;
  const elDims = el.getBoundingClientRect();
  const modernEditorDims = context.$refs.modernEditor.parentElement.getBoundingClientRect();
  if (elDims.bottom >= (modernEditorDims.bottom - dist) || elDims.top <= (modernEditorDims.top + dist)) {
    el.scrollIntoView(scrollOptions);
  }
};

export const handleMouseMove = (context, event, index) => {
  // if mouse is not pressed - this event is supposed to set hover state instead
  if (!context.mousePressed) {
    if (index >= context.blocks.length || index < 0) return;
    context.blockIdHover = context.blocks[index];
    return;
  }

  // if mouse is pressed - it is suppsoed to change selection state
  const startSelectionIndex = getBeginningOfMousePress(context);
  if (index === -1) {
    // const dist = event.offsetY - context.paddingTop; // subtract padding top
    const dist = event.offsetY;
    index = componentHandlers.getComponentThatMapsToClick(context, dist).index;
  }

  if (index === -1 || startSelectionIndex === -1) return;

  if (index === startSelectionIndex) {
    // check if index is already block selected - if it is - then make sure it's the only one selected
    // basicaly dont start a new selection - but triage existing selections
    // if (context.blockSelections[index]) {
    //   context.blockSelections.forEach((x, i) => {
    //     if (i === index) return;
    //     context.blockSelections[i] = false;
    //   });
    // }
    return;
  }

  // selecting up
  if (startSelectionIndex > index) {
    // handleScroll(context, index, { block: 'end' });
    handleScrollSensitive(context, index, 10, { block: 'end' });
    // context.blocks.forEach((_, i) => {
    //   if (i >= index && i <= startSelectionIndex) {
    //     context.blockSelections[i] = true;
    //   } else {
    //     context.blockSelections[i] = false;
    //   }
    // });
    context.emitter.emit('hide-selection-menu');
    context.showingSelectionMenu = false;
    context.showingSyncedBlockMenu = false;
    return;
  }

  // selecting down
  if (startSelectionIndex < index) {
    // handleScroll(context, index, { block: 'center' });
    handleScrollSensitive(context, index, 10, { block: 'center' });
    context.blocks.forEach((_, i) => {
      // if (i >= startSelectionIndex && i <= index) {
      //   context.blockSelections[i] = true;
      // } else {
      //   context.blockSelections[i] = false;
      // }
    });
    context.emitter.emit('hide-selection-menu');
    context.showingSelectionMenu = false;
    context.showingSyncedBlockMenu = false;
    return;
  }
};
