/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */

import * as helpers from '@/helpers/commonFunctions';

export const addComment = (context, pageId, annotationId, value) => {
  if (annotationId == null) {
    const id = helpers.guid();
    const anno = {
      id,
      isResolved: false,
      isInline: false,
      from: {},
      to: {},
      ownerId: context.userData.userId,
      pageId,
      comments: [
        {
          date: Date.now(),
          message: value,
          ownerId: context.userData.userId,
        },
      ],
    };

    context.$store.dispatch('modernPages/addAnnotation', { pageId, annotationId: id, value: anno });
    return;
  }
  if (context.annotations[annotationId] == null) return;
  if (!context.currentAnnotationsIDs.includes(annotationId)) return;

  const comment = {
    date: Date.now(),
    message: value,
    ownerId: context.userData.userId,
  };

  context.$store.dispatch('modernPages/addComment', { pageId, annotationId, comment });
};

export const confirmDeleteComment = (context, pageId) => {
  const question = 'Would you like to delete this comment?';
  const buttons = [
    {
      text: 'Delete',
      isHarmful: true,
      event: 'Delete',
    },
    {
      text: 'Cancel',
      event: 'Cancel',
    },
  ];

  const payload = {
    question,
    buttons,
    pageId,
    context: 'DeleteComment',
  };

  context.showModal2('Confirmation', payload);
};

export const deleteComment = (context, { index, pageId, annotationId }) => {
  if (context.annotations[annotationId] == null) return;
  if (!context.currentAnnotationsIDs.includes(annotationId)) return;
  if (index >= context.annotations[annotationId].comments.length) return;

  context.deleteInfo = { annotationId, index, pageId };
  confirmDeleteComment(context, pageId);
};

export const editComment = (context, { index, pageId, annotationId, value }) => {
  if (context.annotations[annotationId] == null) return;
  // if (!context.currentAnnotationsIDs.includes(annotationId)) return;
  if (index >= context.annotations[annotationId].comments.length) return;

  if (value === '') {
    context.deleteInfo = { annotationId, index, pageId };
    confirmDeleteComment(context, pageId);
    return;
  }

  context.$store.dispatch('modernPages/editComment', { pageId, annotationId, index, value });
};

export const resolveComment = (context, pageId, annotationId) => {
  if (context.annotations[annotationId] == null) return;
  if (!context.currentAnnotationsIDs.includes(annotationId)) return;

  context.$store.dispatch('modernPages/updateAnnotationIsResolved', { pageId, annotationId, value: true });
  if (context.annotations[annotationId].isInline) {
    context.$store.dispatch('editor/setMarkedTextRemovalID', annotationId);
  }
};

export const handleDeleteComment = (context, pageId, event) => {
  if (event === 'Cancel') {
    context.deleteInfo = {};
    return;
  }
  const { annotationId, index } = context.deleteInfo;
  if (annotationId == null || index == null) return;

  context.$store.dispatch('modernPages/deleteComment', { pageId, annotationId, index });
  context.deleteInfo = {};
  if (context.annotations[annotationId].comments.length === 0) {
    resolveComment(context, pageId, annotationId);
    context.$store.dispatch('modernPages/removeAnnotation', { pageId, annotationId });
  }
};

export const handleClickConfirmation = (contextThis, obj) => {
  const { context, event, pageId } = obj;
  if (!['DeleteComment'].includes(context)) return;

  contextThis.hideModal(1);
  if (context === 'DeleteComment') {
    handleDeleteComment(contextThis, pageId, event);
  }
};

export const createNotification = (context, pageId, action = 'comment', recipientId = null) => {
  if (recipientId == null) {
    const pageObj = context.pageObject(pageId);
    recipientId = pageObj?.ownerId;
  }

  const authorId = context.userData.userId;
  if (recipientId === authorId) return;
  const noteObject = {
    authorId,
    recipientId,
    orgId: context.userData.orgId,
    action,
    pageId,
  };
  context.$store.dispatch('notifications/createNotification', noteObject);
};
