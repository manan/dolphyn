/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable prefer-object-spread */
/* eslint-disable import/prefer-default-export */
import { defineStore } from 'pinia';
// import * as helpers from '@/helpers/commonFunctions';
// import store from '@/store/index';

import type { Queries, QueryFull } from '@/types/query';

export const useQueryStore = defineStore('queryStore', {
  state: () => ({ all: {} as Queries }),
  getters: {
  },
  actions: {
    addQueryResult(queryId: string, queryResult: QueryFull) {
      this.all[queryId] = queryResult;
    },
  },
});
