/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable object-curly-newline */

// decide what will be the parent id for a given page type - useful when creating new cells
export const decideParentId = (context, pageType, pageSubtype) => {
  if (pageType === 'code') return context.pageId;
  if (pageType === 'block') return context.rootPageByType('block')?.pageId ?? context.pageId;
  if (pageType === 'api') return context.rootPageByType('api')?.pageId ?? context.pageId;
  if (pageType === 'model') return context.rootPageByType('model')?.pageId ?? context.pageId;
  if (pageType === 'data') return context.rootPageByType('data')?.pageId ?? context.pageId;
  if (pageType === 'embed') return context.pageId;
  return context.pageId;
};

export const dummy = null;
