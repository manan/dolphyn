/* eslint-disable no-console */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */
/* eslint-disable max-len */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-unused-vars */
/* eslint-disable no-useless-return */
/* eslint-disable no-await-in-loop */

import { nextTick } from 'vue';
import { cloneDeep } from 'lodash';

import * as constants from '@/utilities/constants';
import * as commandWindow from '@/utilities/commandWindow';
import * as helpers from '@/helpers/commonFunctions';

import * as commands from './commands';
import * as selection from './selection';
import * as outputFunctions from './outputFunctions';
import * as embeds from './embeds';
import * as componentHandlers from './componentHandlers';

export const dispatchCommands = async (context, currCommand, fromId, isFromIdEmpty) => {
  context.slashHelperContext = { id: fromId };

  if (currCommand === 'importBlock') {
    await commands.importBlock(context);
  }

  if (currCommand === 'table') {
    // await commands.createDataFrame(context);
    const componentId = await outputFunctions.addEmptyTable(context, { id: fromId });
    await nextTick();
    context.emitter.emit('did-fake-click', { pageId: componentId, refName: 'selectDF' });
  }

  if (currCommand === 'chart') {
    // await commands.createChart(context);
    const componentId = await outputFunctions.addEmptyChart(context, { id: fromId });
    await nextTick();
    context.emitter.emit('did-fake-click', { pageId: componentId, refName: 'selectDF' });
  }

  if (commandWindow.dataConnectionsCommands.includes(currCommand)) {
    await commands.connectData(context, currCommand);
  }

  if (commandWindow.seedBlockCommands.includes(currCommand)) {
    commands.addSeedCodeBlock(context, currCommand);
  }

  if (currCommand === 'runSelection') {
    selection.hideSelectionMenu(context);
    await nextTick();
  }

  if (currCommand === 'parameterizeSelection') {
    selection.hideSelectionMenu(context);
  }

  if (currCommand === 'annotateSelection') {
    selection.hideSelectionMenu(context);
    // selection.annotate(context);
  }

  if (['markdown', 'text', 'callout', 'h1', 'h2', 'h3'].includes(currCommand)) {
    await embeds.markdown(context, currCommand);
  }

  if (currCommand === 'actionButton') {
    await embeds.actionButton(context);
  }

  if (currCommand === 'createData') {
    await embeds.createData(context, constants.DATA_CONFIG_FILE_UPLOAD);
  }

  if (currCommand.startsWith('createData_')) {
    const dataType = currCommand.split('_')[1];
    await embeds.createData(context, dataType);
  }

  if (currCommand.startsWith('input_')) {
    const inputId = currCommand.split('_')[1];
    await embeds.embedInputParameter(context, inputId);
  }

  // delete fromId? - only if it is empty?
  if (isFromIdEmpty) {
    await componentHandlers.deleteComponent(context, { componentId: fromId });
  }
};

export const runMultipleBlocks = async (context, blockList) => {
  context.runningMultipleBlocks = true;
  context.progress = 0;
  context.progress = 100;
  context.hideNotification();
  context.runningMultipleBlocks = false;
  setTimeout(() => {
    context.progress = 0;
  }, 1000);
};

export const runAllCommand = async (context) => {
  await runMultipleBlocks(context, cloneDeep(context.blocks));
};

export const runAllBelowCommand = async (context, id) => {
  const blocks = cloneDeep(context.blocks);
  const idx = blocks.indexOf(id);
  if (id === -1) return;
  await runMultipleBlocks(context, blocks.filter((b, bIdx) => bIdx > idx));
};
