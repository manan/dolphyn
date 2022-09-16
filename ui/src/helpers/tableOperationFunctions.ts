/* eslint-disable import/prefer-default-export */
/* eslint-disable no-unused-vars */
/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-globals */
/* eslint-disable prefer-destructuring */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */

// import * as logger from '@/utilities/logger';
// import * as helpers from '@/helpers/commonFunctions';
// import * as tableActions from '@/components/Common/Table/js/tableActions';

// // this helper functuon tells us when the externalContext should be used to update stuff dynamically
// // we will keep updating this as our coddebase evolves
// export const isExtenalContextEligibleForDynamicUpdate = (externalContext) => {
//   if (helpers.isObjectNullOrEmpty(externalContext)) return false;
//   if (externalContext.hasNewColumnValues) return false;
//   return true;
// };

// export const updateTableOperationsDynamically = async ({ tableOperations, compositeObjectForColumns, headerStatusList, headerIDList, totalRows }, id) => {
//   const opsToUpdate = [];
//   for (let i = 0; i < tableOperations.length; i += 1) {
//     const op = tableOperations[i];
//     const { name, context } = op;
//     if (name === 'addColumn') {
//       const { externalContext } = context;
//       if (isExtenalContextEligibleForDynamicUpdate(externalContext)) {
//         const result = tableActions.constructNewColumnValues(externalContext, { compositeObjectForColumns, headerStatusList, headerIDList, totalRows });
//         const { code } = result;
//         const { transform } = context;
//         transform.code = code;
//         opsToUpdate.push(op);
//       }
//     }
//   }
//   return opsToUpdate;
// };

export const dummy = null;
