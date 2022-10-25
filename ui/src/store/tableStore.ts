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
        name: ['Logan Roy', 'Kendall Roy', 'Roman Roy', 'Siobhan Roy', 'Tom Wambsgans', 'Gregory Hirsch', 'Connor Roy', 'Marscha', 'Gerri Kellman', 'Karl', 'Frank'],
        email: ['logan@waystar.io', 'kendall@waystar.io', 'roman@waystar.io', 'siobhan@waystar.io', 'tom@waystar.io', 'g@waystar.io', 'c@waystar.io', 'm@waystar.io', 'g@waystar.io', 'karl@waystar.io', 'frank@waystar.io'],
        membership: ['CEO', 'Fallen Knight', 'The Junior', 'Only daughter', 'Backstabber', 'Silent crusher', 'Interested in politics at a very young age', 'Shrewd woman', 'Puppett', 'Puppett 2', 'Puppett 3'],
        profileUrl: [
          'logan_roy.png',
          'kendall_roy.png',
          'roman_roy.png',
          'siobhan_roy.png',
          'tom_wambsgans_succession.png',
          'cousin_greg_succession.png',
          'connor_roy_succession.png',
          'marcia_succession.png',
          'gerri_succession.png',
          'karl_succession.png',
          'frank_succession.png',
        ],
      },
    },
  }),
  getters: {
    tablePage: (state) => ((id: string) => state.data[id] ?? {}),
    tableData: (state) => ((id: string) => state.data[id] ?? {}),
    columnOptions: (state) => ((id, allowNone = false) => {
      const data = state.data[id] ?? {};
      const result = Object.keys(data).map((columnName) => ({ name: columnName, id: columnName, value: columnName }));
      if (allowNone) {
        // adding a none option
        return [{ name: '—', id: null, value: null }, ...result];
      }
      return result;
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
