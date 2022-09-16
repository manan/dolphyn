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

  if (commandWindow.statisticalTestsCommands.includes(currCommand)) {
    await embeds.embedStatsBlock(context, currCommand);
  }

  if (currCommand === 'runSelection') {
    selection.hideSelectionMenu(context);
    await nextTick();
  }

  if (currCommand === 'parameterizeSelection') {
    selection.hideSelectionMenu(context);
    // commands.parameterize(context);
  }

  if (currCommand === 'annotateSelection') {
    selection.hideSelectionMenu(context);
    // selection.annotate(context);
  }

  if (currCommand === 'code') {
    await context.addNewAddCodeComponent({
      pageId: context.pageId,
      id: fromId,
      incrementIndex: componentHandlers.doesCodeHaveOutput(context, fromId) ? 1 : 0,
    });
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

  if (currCommand === 'runSQL') {
    const componentId = await embeds.createSQL(context, '');
    await nextTick();
    context.emitter.emit('did-fake-click', { pageId: componentId, refName: 'selectDF' });
  }

  if (currCommand === 'createModel') {
    await embeds.saveModelEmbed(context);
  }

  if (currCommand === 'createApi') {
    await embeds.createApiEmbed(context);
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

export const runMultipleBlocksOld = async (context, blockList) => {
  for (let i = 0; i < blockList.length; i += 1) {
    const currBlock = blockList[i];
    await componentHandlers.runComponent(context, currBlock, {});
    // console.log(currBlock, context.blockRunStatus[currBlock]);
    while (context.blockRunStatus[currBlock] === 'inProgress') {
      await helpers.sleep(100);
    }
    // console.log(currBlock, context.blockRunStatus[currBlock]);
    if (context.blockRunStatus[currBlock] === 'error') return;
  }
};

export const runMultipleBlocks = async (context, blockList) => {
  context.runningMultipleBlocks = true;
  context.progress = 0;
  // set all blocks to queued status
  for (let i = 0; i < blockList.length; i += 1) {
    context.$store.dispatch('misc/setBlockRunStatus', { id: blockList[i], status: 'queued' });
  }

  for (let i = 0; i < blockList.length; i += 1) {
    context.showNotification({
      text: `Running blocks: ${context.progress}% complete`,
      // hangTime: 2000,
      persistent: true,
    });
    const currBlock = blockList[i];
    await componentHandlers.runComponent(context, currBlock, {});

    // if block is still queued - it means it had nothign to run - so turn it to success
    if (context.blockRunStatus[currBlock] === 'queued') {
      context.$store.dispatch('misc/setBlockRunStatus', { id: currBlock, status: 'success' });
    }

    // if block status is in progress, keep waiting
    while (context.blockRunStatus[currBlock] === 'inProgress') {
      await helpers.sleep(100);
    }

    // if currBlock has error, dequeue all the remaining blocks and return
    if (context.blockRunStatus[currBlock] === 'error') {
      for (let j = i + 1; j < blockList.length; j += 1) {
        context.$store.dispatch('misc/setBlockRunStatus', { id: blockList[j], status: null });
      }
      context.progress = 100;
      context.hideNotification();
      context.runningMultipleBlocks = false;
      return;
    }
    context.progress = Math.ceil(((i + 1) / blockList.length) * 100);
  }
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
