/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable object-curly-newline */
import { cloneDeep } from 'lodash';
import { nextTick } from 'vue';

import * as dataFunctions from '@/helpers/dataFunctions';
import * as helpers from '@/helpers/commonFunctions';
import * as constants from '@/utilities/constants';

import * as pageConfigFunctions from '@/helpers/pageConfigFunctions';

import * as componentHandlers from './componentHandlers';
import * as mouseHandlers from './mouseHandlers';
import * as workspace from './workspace';

const actionToPageMap = {
  revenueForecasting: '44abbed537394278b3b6c435c47b6d96',
  churnAnalysis: 'd002fe2e0b6b422c9cdfd991f26b659e',
  abTesting: 'c02c70f328e342bcae048bae59e231ef',
};

export const addFromTemplate = async (context, pageId, action) => {
  if (actionToPageMap[action] == null) return;
  const { page } = await context.$store.dispatch('modernPages/getPageObject', { pageId: actionToPageMap[action], depth: 'recursive', quickReturn: true });
  await context.$store.dispatch('modernPages/extractPageForTemplate', { pageObjectIncoming: page, newPageId: pageId });
};

export const dummy = null;
