/* eslint-disable no-param-reassign */
export const state = {
  show: false,
  component: '',
  props: {},
  customStyle: {},
  modalReadyToClose: false,
  isWide: false,
};

export const mutations = {
  UPDATE_SHOW(statex, val) {
    statex.show = val;
  },
  UPDATE_COMPONENT(statex, val) {
    statex.component = val;
  },
  UPDATE_PROPS(statex, val) {
    statex.props = val;
  },
  UPDATE_MODAL_READY_TO_CLOSE(statex, val) {
    statex.modalReadyToClose = val;
  },
  UPDATE_STYLE(statex, val) {
    statex.customStyle = val;
  },
  UPDATE_IS_WIDE(statex, val) {
    statex.isWide = val;
  },
};

export const actions = {
  hideModal({ commit }) {
    commit('UPDATE_SHOW', false);
  },
  setAndDisplayModal({ commit }, payload) {
    // Reset
    commit('UPDATE_STYLE', null);

    const props = {
      ...payload.props,
      inModal: true,
      modalName: 'modal',
    };

    commit('UPDATE_COMPONENT', payload.component);
    commit('UPDATE_PROPS', props);

    if (payload.style) {
      commit('UPDATE_STYLE', payload.style);
    }

    commit('UPDATE_SHOW', true);
  },
  updateModalReadyToClose({ commit }, val) {
    commit('UPDATE_MODAL_READY_TO_CLOSE', val);
  },
  setIsWide({ commit }, isWide) {
    commit('UPDATE_IS_WIDE', isWide);
  },
};

export const getters = {
  show: (statex) => statex.show,
  component: (statex) => statex.component,
  props: (statex) => statex.props,
  modalReadyToClose: (statex) => statex.modalReadyToClose,
  customStyle: (statex) => statex.customStyle,
  isWide: (statex) => statex.isWide,
};

export const namespaced = true;
