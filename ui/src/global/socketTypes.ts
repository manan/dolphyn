/* eslint-disable no-unused-vars */
import type { Socket } from 'socket.io-client';

export interface ServerToClientEvents {
  noArg: () => void;
  basicEmit: (a: number, b: string, c: Buffer) => void;
  withAck: (d: string, callback: (e: number) => void) => void;
  hello: () => void;
  join: () => void;
  leave: () => void;
  apis: (data: any) => void;
  json: () => void;
  save_page: (data: any) => void;
  sync_changes: (changeData: any) => void;
  request_temp_state: (sid: string) => void;
  save_temp_state: (focusStateData: any) => void;
  save_query_result: (queryResult: any) => void;
  page_users: (data: any) => void;
  table_data: (data: any) => void;
  chart_data: (data: any) => void;
  api: (data: any) => void;
  pod: (data: any) => void;
  notifications: (data: any) => void;
  update_kernel: (object: any) => void;
  save_code_outputs: (outputObject: any) => void;
  run_code: (outputObject: any) => void;
}

export interface roomObject {
  room: string;
  user: any;
}

interface ClientToServerEvents {
  hello: () => void;
  join: ({ room: string, user: any }) => void;
  leave: ({ room: string, user: any }) => void;
  listen: (room: roomObject) => void;
  json: (data: any) => void;
  sync_changes: (changeData: any) => void;
  save_temp_state: (focusState: any) => void;
  save_current_focus: (currentFocus: any) => void;
  save_page: (data: any) => void;
  save_code_only: (data: any) => void;
  table_data: (data: any) => void;
  chart_data: (data: any) => void;
  page_meta_data: (data: any) => void;
  page_schema: (data: any) => void;
  notifications: (data: any) => void;
  kernel_action: (data: any) => void;
  save_code_outputs: (data: any) => void;
  run_code: (data: any) => void;

}

interface InterServerEvents {
  ping: () => void;
}

export interface socketAPIServerState {
  connected: boolean,
  data: {},
  connection: Socket<ServerToClientEvents, ClientToServerEvents> | null,
  apis: {},
}

export interface socketCodeServerState {
  connected: boolean,
  data: {},
  kernelStatus: {},
  connection: Socket<ServerToClientEvents, ClientToServerEvents> | null,
}

export interface kernelObject {
  kernelId?: string;
  baseUrl?: string;
  action?: string;
  pageId?: string;
}

export interface socketEditorState {
  connected: boolean,
  data: any,
  changeData: any,
  connection: Socket<ServerToClientEvents, ClientToServerEvents> | null,
  apis: any,
  pod: any,
  tableData: any,
  chartData: any,
  incomingChartDataFlag: any,
  pageUsers: any,
  notificationsArrived: boolean,
  notificationsArray: any[],
  tableDataArrived: any,
  dataArrived: any,
  changeDataArrived: any[],
  focusStateData: any,
  focusStateDataArrived: any[],
  rooms: roomObject[],
  queryData: any,
  queryDataArrived: any[],
  currentFocus: any | null,
  timeout: number | undefined,
}
