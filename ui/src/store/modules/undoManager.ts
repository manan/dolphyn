/* eslint-disable no-param-reassign */

export const state = {
  undoStacks: {},
  redoStacks: {},
};

export const getters = {
  getUndoStack: (statex) => ((id) => statex?.undoStacks[id] ?? {}),
  getRedoStack: (statex) => ((id) => statex?.redoStacks[id] ?? {}),
};

export const actions = {
  undo({ getters: gettersx, dispatch }, id) {
    const undoStack = gettersx.getUndoStack(id);
    const redoStack = gettersx.getRedoStack(id);
    // console.log('undo stack:', JSON.stringify(undoStack));
    if (!undoStack?.length) {
      return;
    }
    const action = undoStack.pop();
    // update({ state: statex, dispatch, rootState, commit },
    // { pageId, keyPath = [], newValue, sync = true, forceSync = true, isInApp = false })
    dispatch('modernPages/update', {
      pageId: action.objectId,
      keyPath: action.event.keyPath,
      newValue: action.event.oldValue,
      shouldUndo: false,
    }, { root: true });
    redoStack.push(action);
  },
  redo({ getters: gettersx, dispatch }, id) {
    const undoStack = gettersx.getUndoStack(id);
    const redoStack = gettersx.getRedoStack(id);
    // console.log('redo stack:', JSON.stringify(redoStack));
    if (!redoStack?.length) {
      return;
    }
    const action = redoStack.pop();
    // apply the redo action to the page
    dispatch('modernPages/update', {
      pageId: action.objectId,
      keyPath: action.event.keyPath,
      newValue: action.event.newValue,
      shouldUndo: false,
    }, { root: true });
    undoStack.push(action);
  },
  addAction({ commit, getters: gettersx }, { id, action }) {
    commit('INIT_STACK', id);
    const undoStack = gettersx.getUndoStack(id);
    const redoStack = gettersx.getRedoStack(id);
    redoStack.splice(0, redoStack.length);
    undoStack.push(action);
  },
};

export const mutations = {
  INIT_STACK(statex, id) {
    if (!statex.undoStacks[id]) {
      statex.undoStacks[id] = [];
    }
    if (!statex.redoStacks[id]) {
      statex.redoStacks[id] = [];
    }
  },
};

export const namespaced = true;
