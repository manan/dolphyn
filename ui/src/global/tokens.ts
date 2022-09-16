/* eslint-disable max-len */
import { reactive, readonly } from 'vue';
import tokensAPI from '@/apis/tokens';
import socketEditor from './socketEditor';
// import * as logger from '@/utilities/logger';

const connectWebSocket = () => {
  socketEditor.connectWebSocket();
};

const disconnectWebSocket = () => {
  socketEditor.disconnectWebSocket();
};

const state = reactive({
  accessToken: null,
  accessTokenExpTime: null,
  refreshInProgress: false,
});

const setAccessToken = function (val) {
  // console.log('setting access token');
  state.accessToken = val;
};

const setAccessTokenExpTime = function (val) {
  state.accessTokenExpTime = val;
};

const setRefreshInProgress = function (val) {
  state.refreshInProgress = val;
};

const getAccessTokenOnRefresh = async () => {
  // console.log('inside get access token on refresg');
  setRefreshInProgress(true);
  const { accessToken, accessTokenExpTime } = await tokensAPI.TokenService.getTokenOnSilentRefresh();
  setRefreshInProgress(false);
  // console.log(accessToken);
  if (accessToken == null) {
    return false;
  }
  setAccessToken(accessToken);
  setAccessTokenExpTime(accessTokenExpTime);
  setTimeout(getAccessTokenOnRefresh, 780000);
  return true;
};

const getAccessTokenAsync = async () => {
  if (state.accessToken == null) {
    const refreshFlag = await getAccessTokenOnRefresh();
    if (refreshFlag) {
      // console.log('Refresh has worked ');
      // console.log(state.accessToken);
      return state.accessToken;
    }
    return null;
  }
  return state.accessToken;
};

const getAccessTokenOnLogin = async ({ email, password }) => {
  setRefreshInProgress(true);
  const {
    accessToken,
    accessTokenExpTime,
    status,
    userData,
  } = await tokensAPI.TokenService.getTokenOnLogin(email, password);
  setRefreshInProgress(false);
  if (accessToken == null) {
    return { status, userData };
  }
  setAccessToken(accessToken);
  setAccessTokenExpTime(accessTokenExpTime);
  setTimeout(getAccessTokenOnRefresh, 780000);
  window.localStorage.setItem('d_user_id', userData.userId);
  connectWebSocket();
  return { status, userData };
};

const logOut = async (main = true) => {
  if (main) {
    await tokensAPI.TokenService.logOut();
  }
  setAccessTokenExpTime(null);
  setAccessToken(null);
  if (main) {
    window.localStorage.setItem('logout', Date.now().toString());
    window.localStorage.setItem('d_user_id', 'null');
  }
  disconnectWebSocket();
};

const syncLogout = async (event) => {
  if (event.key === 'logout') {
    await logOut(false);
  }
};

const getAccessTokenOnMagic = async (payload) => {
  setRefreshInProgress(true);
  const {
    accessToken,
    accessTokenExpTime,
    status,
    userData,
    duplicateSignup,
  } = await tokensAPI.TokenService.getTokenOnMagic(payload);
  setRefreshInProgress(false);
  if (accessToken == null) {
    return { status, userData };
  }
  setAccessToken(accessToken);
  setAccessTokenExpTime(accessTokenExpTime);
  setTimeout(getAccessTokenOnRefresh, 780000);
  window.localStorage.setItem('d_user_id', userData.userId);
  connectWebSocket();
  return { status, userData, duplicateSignup };
};

export default {
  state: readonly(state),
  getAccessTokenAsync,
  getAccessTokenOnLogin,
  getAccessTokenOnRefresh,
  logOut,
  syncLogout,
  getAccessTokenOnMagic,
};
