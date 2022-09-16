/* eslint-disable no-param-reassign */
import * as logger from '@/utilities/logger';

export const addPageIdToRoute = () => {
};

export const removePageIdFromRoute = (context) => {
  context.$store.dispatch('modernPages/clearCurrPage');
  logger.log(`rerouting to ${context.currAnchor.pageId}`);
  context.$router.push({ path: '/home/apps' });
};
