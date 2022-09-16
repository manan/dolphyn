/* eslint-disable max-len */
/* eslint-disable no-param-reassign */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-use-before-define */

import { reactive, readonly } from 'vue';
import io from 'socket.io-client';
import type { socketEditorState } from './socketTypes';
// import * as logger from '@/utilities/logger';

const state: socketEditorState = reactive({
  connected: false,
  data: {},
  changeData: {},
  connection: null,
  apis: {},
  pod: {},
  tableData: {},
  chartData: {},
  incomingChartDataFlag: {},
  pageUsers: {},
  notificationsArrived: false,
  notificationsArray: [],
  tableDataArrived: {},
  dataArrived: {},
  changeDataArrived: [],
  focusStateData: {},
  focusStateDataArrived: [],
  rooms: [],
  queryData: {},
  queryDataArrived: [],
  currentFocus: null,
  timeout: undefined,
});

const tryReconnect = () => {
  clearTimeout(state.timeout);
  state.timeout = window.setTimeout(connectWebSocket, 1000);
};

const connectWebSocket = () => {
  if (state.connection && state.connection.connected) {
    return;
  }
  state.connection = io(`${import.meta.env.VITE_BACKEND_URL_WSS}/editorpage`, {
    closeOnBeforeunload: false, // So that socket can send info before browser closes
    reconnection: true,
    reconnectionDelay: 500,
    reconnectionDelayMax: 1000,
    reconnectionAttempts: Infinity,
    transports: ['websocket'],
    // rememberTransport: false,
  });
  state.connected = true;

  state.connection.on('disconnect', (reason) => {
    console.warn(`Socket.IO has disconnected: ${reason}. Attempting to reconnect.`);
    tryReconnect();
  });

  state.connection.on('connect_error', () => {
    console.warn('Socket IO connection error. Attempting to reconnect.');
    tryReconnect();
  });

  state.connection.on('connect', () => {
    //
  });

  state.connection.on('hello', () => {
    // console.log('connection ready');
    state.connected = true;
    // clearInterval(state.interval);
    console.log(`Rejoining ${state.rooms.length} rooms`);
    state.rooms.forEach((room) => {
      joinRoom(room.room, room.user, false);
    });
    // logger.log(x);
  });

  state.connection.on('json', () => {
    //
  });

  state.connection.on('join', () => {
    // logger.log('joined - confirmed by backend');
  });

  state.connection.on('leave', () => {
  });

  state.connection.on('save_page', (data) => {
    const { pageId } = data;
    const newDict = {};
    newDict[pageId] = data;
    state.data = {
      ...state.data,
      ...newDict,
    };

    const tempDict = {};
    tempDict[pageId] = true;
    state.dataArrived = {
      ...state.dataArrived,
      ...tempDict,
    };
  });

  state.connection.on('sync_changes', (changeData) => {
    const pageId = changeData.objectId;
    const newDict = {};
    newDict[pageId] = changeData;
    state.changeData = {
      ...state.changeData,
      ...newDict,
    };
    state.changeDataArrived = [...state.changeDataArrived, pageId];
  });

  state.connection.on('request_temp_state', (sid) => {
    const currentFocus = state.currentFocus;
    if (currentFocus) {
      const focusState = {
        pageId: currentFocus.pageId,
        userId: currentFocus.userId,
        room: sid,
        action: 'addFocus',
      };
      state.connection?.emit('save_temp_state', focusState);
    }
  });

  state.connection.on('save_temp_state', (focusStateData) => {
    const { pageId } = focusStateData;
    const newDict = {};
    newDict[pageId] = focusStateData;
    state.focusStateData = {
      ...state.focusStateData,
      ...newDict,
    };
    state.focusStateDataArrived = [...state.focusStateDataArrived, pageId];
  });

  state.connection.on('save_query_result', (queryResult) => {
    state.queryData[queryResult.queryId] = queryResult;
    state.queryDataArrived = [
      ...state.queryDataArrived,
      queryResult.queryId,
    ];
    // console.log('Save query result of id', queryResult.queryId, 'length', Object.keys(state.queryData).length);
  });

  state.connection.on('page_users', (data) => {
    const { id, users } = data;
    state.pageUsers[id] = users;
    // console.log({ id, users });
  });

  state.connection.on('table_data', (data) => {
    const { id, ...otherData } = data;
    // console.log('********');
    // console.log(otherData);
    const newDict = {};
    newDict[id] = otherData;
    state.tableData = {
      ...state.tableData,
      ...newDict,
    };

    const tempDict = {};
    tempDict[id] = true;
    state.tableDataArrived = {
      ...state.tableDataArrived,
      ...tempDict,
    };
  });

  state.connection.on('chart_data', (data) => {
    const { id, ...otherData } = data;
    // console.log('********');
    // console.log(otherData);
    // console.log(id);
    const newDict = {};
    newDict[id] = otherData;
    state.chartData = {
      ...state.chartData,
      ...newDict,
    };

    state.incomingChartDataFlag[id] = true;
  });

  state.connection.on('api', (data) => {
    // logger.log('received api data from socket');
    // logger.log(data);
    const newDict = {};
    newDict[data.pageId] = {
      ...data,
    };
    state.apis = {
      ...state.apis,
      ...newDict,
    };
  });
  state.connection.on('pod', (data) => {
    state.pod = {
      ...state.pod,
      ...data,
    };
  });

  state.connection.on('notifications', (data) => {
    // console.log('received notifications response from backend websocket');
    // console.log(data);
    state.notificationsArray = data.all;
    state.notificationsArrived = true;
  });
};

const disconnectWebSocket = () => {
  if (state.connection) {
    state.connection.disconnect();
  }
  state.connected = false;
};

const joinRoom = (room, user = {}, saveRoom = true) => {
  if (state.connection == null) return;
  if (room === '') return;
  if (saveRoom) {
    state.rooms.push({ room, user });
  }
  state.connection.emit('join', { room, user });
};

const listenRoom = (room, user = {}) => {
  if (state.connection == null) return;
  if (room === '') return;
  state.connection.emit('listen', { room, user });
};

const leaveRoom = (room, user = {}) => {
  if (state.connection == null) return;
  if (room === '') return;
  state.connection.emit('leave', { room, user });
};

const sendMessage = (data) => {
  if (state.connection == null) return;
  state.connection.emit('json', data);
};

const sendChanges = (changeData) => {
  if (state.connection == null) return;
  state.connection.emit('sync_changes', changeData);
};

const sendFocusState = (focusState) => {
  if (state.connection == null) return;
  state.connection.emit('save_temp_state', focusState);
};

const sendCurrentFocus = (currentFocus) => {
  if (state.connection == null) return;
  state.connection.emit('save_current_focus', currentFocus);
};

const sendPageData = (data) => {
  if (state.connection == null) return;
  state.connection.emit('save_page', data);
};

const sendCodeForPage = (data) => {
  if (state.connection == null) return;
  state.connection.emit('save_code_only', data);
};

const sendTableData = (data) => {
  if (state.connection == null) return;
  state.connection.emit('table_data', data);
};

const sendChartData = (data) => {
  if (state.connection == null) return;
  state.connection.emit('chart_data', data);
};

const sendPageMetaData = (data) => {
  if (state.connection == null) return;
  state.connection.emit('page_meta_data', data);
};

const sendPageSchemaData = (data) => {
  if (state.connection == null) return;
  state.connection.emit('page_schema', data);
};

const sendNotificationData = (data) => {
  if (state.connection == null) return;
  state.connection.emit('notifications', data);
};

const getCurrentFocus = () => state.currentFocus;

const getTableData = (id) => state.tableData[id];

const getChartData = (id) => state.chartData[id];

const getChangeData = (id) => state.changeData[id];

const setIncomingChartDataFlag = (id, flag) => {
  state.incomingChartDataFlag[id] = flag;
};

const getIncomingChartDataFlag = (id) => state.incomingChartDataFlag[id];

const getPageUsers = (id) => state.pageUsers[id];

const getQueryData = () => state.queryData;

const getHasQueryDataArrived = (queryId) => state.queryData[queryId] !== undefined;

const setNotificationsArrived = (val) => {
  state.notificationsArrived = val;
};

const setTableDataArrived = (id, flag) => {
  const tempDict = {};
  tempDict[id] = flag;
  state.tableDataArrived = {
    ...state.tableDataArrived,
    ...tempDict,
  };
};

const setDataArrived = (id, flag) => {
  const tempDict = {};
  tempDict[id] = flag;
  state.dataArrived = {
    ...state.dataArrived,
    ...tempDict,
  };
};

const setPodProps = (key, val) => {
  const newDict = {};
  newDict[key] = val;
  state.pod = {
    ...state.pod,
    ...newDict,
  };
};

const setCurrentFocus = (currentFocus) => {
  state.currentFocus = currentFocus;
};

const isPodConnected = () => {
  if (state.pod?.podStatus == null) return true;
  const { podStatus } = state.pod;
  if (podStatus === 'Scaled down') return false;
  if (podStatus === 'Disconnected') return false;
  if (podStatus === 'Running') return true;
  if (podStatus === true) return true;
  return false;
};

export default {
  state: readonly(state),
  connectWebSocket,
  disconnectWebSocket,
  joinRoom,
  listenRoom,
  leaveRoom,
  sendMessage,
  sendChanges,
  sendFocusState,
  sendCurrentFocus,
  getCurrentFocus,
  sendPageData,
  sendTableData,
  getTableData,
  sendChartData,
  getChartData,
  getChangeData,
  setIncomingChartDataFlag,
  getIncomingChartDataFlag,
  getPageUsers,
  getQueryData,
  getHasQueryDataArrived,
  sendPageMetaData,
  sendPageSchemaData,
  sendNotificationData,
  setNotificationsArrived,
  setTableDataArrived,
  setDataArrived,
  sendCodeForPage,
  setPodProps,
  setCurrentFocus,
  isPodConnected,
};
