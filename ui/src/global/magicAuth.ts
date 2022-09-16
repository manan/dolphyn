/* eslint-disable func-names */
/* eslint-disable object-curly-newline */

import { reactive, readonly } from 'vue';
import { Magic } from 'magic-sdk';
import { OAuthExtension } from '@magic-ext/oauth';
import authAPI from '@/apis/auth';

import * as helpers from '@/helpers/commonFunctions';

import socketEditor from './socketEditor';

import * as security from './security';

const m = new Magic(import.meta.env.VITE_MAGIC_LINK_PUBLIC_KEY_LIVE, {
  extensions: [new OAuthExtension()],
});

const timeout = 240 * 60 * 1000; // min, sec, milliseconds

const bufferBeforeRefresh = 5 * 60 * 1000;

const connectWebSocket = () => {
  socketEditor.connectWebSocket();
};

const disconnectWebSocket = () => {
  socketEditor.disconnectWebSocket();
};

const state = reactive({
  // accessToken: null,
  accessToken: 'dolphyn_override',
});

const setAccessToken = function (val) {
  state.accessToken = val;
  sessionStorage.setItem('d_magic_token', security.encryptMessage(val));
};

const getAccessToken = () => {
  if (state.accessToken != null) return state.accessToken;
  if (sessionStorage.getItem('d_magic_token') != null) {
    const token = security.decryptMessage(sessionStorage.getItem('d_magic_token'));
    return token;
  }
  return null;
};

const getAccessTokenOnRefresh = async () => {
  let accessToken;
  try {
    accessToken = await m.user.getIdToken({ lifespan: timeout / 1000 });
  } catch (error) {
    console.log(error);
    setAccessToken(null);
    return false;
  }
  // console.log(`new access token is not null: ${!!accessToken}`);
  setAccessToken(accessToken);
  setTimeout(getAccessTokenOnRefresh, timeout - bufferBeforeRefresh);
  return true;
};

const getAccessTokenAsync = async () => {
  if (state.accessToken == null) {
    if (sessionStorage.getItem('d_magic_token') != null) {
      const storedToken = await sessionStorage.getItem('d_magic_token');
      const token = security.decryptMessage(storedToken);
      setAccessToken(token);
      return token;
    }
    const refreshFlag = await getAccessTokenOnRefresh();
    if (refreshFlag) {
      // console.log('Refresh has worked ');
      return state.accessToken;
    }
    return null;
  }
  return state.accessToken;
};

const logOut = async (main = true) => {
  setAccessToken(null);
  disconnectWebSocket();
  if (main) {
    window.localStorage.setItem('logout', Date.now().toString());
    window.localStorage.setItem('d_user_id', 'null');
  }
};

const logOutMagicAuth = async () => {
  if (state.accessToken == null) return;
  const payload = {
    did: state.accessToken,
  };
  await authAPI.AuthService.magicLogOutServer(payload);
  await m.user.logout();
};

const syncLogout = async (event) => {
  if (event.key === 'logout') {
    await logOut(false);
  }
};

const getUserAuthData = async (payload) => {
  setAccessToken(payload.did);
  const {
    status,
    userData,
    duplicateSignup,
    fromInvite,
  } = await authAPI.AuthService.getTokenOnMagic(payload);

  if (helpers.isObjectNullOrEmpty(userData)) {
    return { status, userData, duplicateSignup, fromInvite };
  }

  setTimeout(getAccessTokenOnRefresh, timeout);
  window.localStorage.setItem('d_user_id', userData.userId);
  window.localStorage.setItem('d_user_email', userData.email);
  connectWebSocket();
  return { status, userData, duplicateSignup, fromInvite };
};

const isLoggedIn = () => state.accessToken != null && state.accessToken !== '' && state.accessToken !== 'null';

export default {
  state: readonly(state),
  getAccessToken,
  getAccessTokenAsync,
  getAccessTokenOnRefresh,
  logOut,
  logOutMagicAuth,
  syncLogout,
  getUserAuthData,
  isLoggedIn,
};
