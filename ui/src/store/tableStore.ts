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
  state: () => ({}),
  getters: {
    tablePage: (state) => ((id: string) => store.getters['modernPages/pageObject'](id)),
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
