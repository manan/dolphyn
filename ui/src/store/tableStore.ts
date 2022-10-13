/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable prefer-object-spread */
/* eslint-disable import/prefer-default-export */
import { defineStore } from 'pinia';
// import * as helpers from '@/helpers/commonFunctions';
import store from '@/store/index';
import type { TableCellType, TableCoreData } from '@/types/tables';
import { useQueryStore } from './queryStore';

export const useTableStore = defineStore('tableStore', {
  state: () => ({
    data: {
      users: {
        name: ['Logan Roy', 'Kendall Roy', 'Roman Roy', 'Siobhan Roy'],
        email: ['logan@waystar.io', 'kendall@waystar.io', 'roman@waystar.io', 'siobhan@waystar.io'],
        membership: ['CEO', 'Fallen Knight', 'The Junior', 'Only daughter'],
        profileUrl: [
          'https://static.wikia.nocookie.net/succession/images/1/1e/16.png/revision/latest?cb=20190831054630',
          'https://static.wikia.nocookie.net/succession/images/4/43/Kendall_Roy.png/revision/latest?cb=20190831064851',
          'https://static.wikia.nocookie.net/succession/images/d/da/Roman_Roy.png/revision/latest?cb=20190927005942',
          'https://static.wikia.nocookie.net/succession/images/3/35/Shiv_Roy.png/revision/latest?cb=20190831064908',
        ],
      },
    },
  }),
  getters: {
    tablePage: (state) => ((id: string) => state.data[id] ?? {}),
    tableData: (state) => ((id: string) => state.data[id] ?? {}),
    columnOptions: (state) => ((id) => {
      const data = state.data[id] ?? {};
      console.log(data);
      return Object.keys(data).map((columnName) => ({ name: columnName, id: columnName, value: columnName }));
    }),
    tableCoreData(): any {
      return (id: string) => {
        const queryId = this.tablePage(id)?.properties?.config?.queryId;
        const queryStore = useQueryStore();
        const data = queryStore.all[queryId];
        return data.queryData;
      };
    },
    tableTransformedData(): any {

    },
    tableOperations(): any {
      return (id: string): any[] => {
        const operations = this.tablePage(id)?.properties?.config?.operations;
        return [];
      };
    },
  },
  actions: {
    getValueByIndex(tableId: string, rowIndex: number, columnIndex: number): TableCellType {
      return 1;
    },
    getValueById(tableId: string, rowId: string, columnId: string): TableCellType {
      return 1;
    },
    getColumnId(tableId: string, columnIndex: number): string {
      return '';
    },
    getRowId(tableId: string, rowIndex: number): string {
      return '';
    },
    getRowIndex(tableId: string, rowId: string): number {
      return 1;
    },
    changeValueByIndex(tableId: string, newValue: TableCellType, rowIndex: number, columnIndex: number): boolean {
      return true;
    },
    changeValueById(tableId: string, newValue: TableCellType, rowId: string, columnId: string): boolean {
      return true;
    },
  },
});
