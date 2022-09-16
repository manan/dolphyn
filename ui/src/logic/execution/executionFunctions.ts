/* eslint-disable no-await-in-loop */
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
import { useAppStore } from '@/store/appStore';
import store from '@/store/index';
import * as helpers from '@/helpers/commonFunctions';
import * as components from '@/logic/definitions/components';

const appStore = useAppStore();

export const checkIfCyclePresent = (appId: string): boolean => {
  const allIds: string[] = store.getters['modernPages/nestedBlocks'](appId);
  let visitedBlockIds: string[] = [];
  for (let i = 0; i < allIds.length; i += 1) {
    const tempDependsOn = store.getters['modernPages/dependsOn'](allIds[i]) ?? [];
    if (helpers.arrayIntersection(visitedBlockIds, tempDependsOn).length > 0) return true;
    visitedBlockIds = [...visitedBlockIds, ...tempDependsOn];
  }
  return false;
};

export const runComponent = async (id: string): Promise<void> => {
  const page = components.getPage(id);
  if (components.isRichText(page)) {
    // may need to update some dynamic refs for the rich text
  }
  if (components.isInput(page)) {
    // update global state
  }
  if (components.isTable(id)) {
    // update table state and table render - via a call to the backend?
  }
  if (components.isChart(id)) {
    // update chart state and chart render - via a call to the backend?
  }
};

export const getAllDependentComponents = (appId: string, startBlockId: string): string[] => {
  const allIds: string[] = store.getters['modernPages/nestedBlocks'](appId);

  const mapOfDependentComponents = {};
  allIds.forEach((id) => {
    const tempDependsOn = store.getters['modernPages/dependsOn'](id) ?? [];
    tempDependsOn.forEach((dId) => {
      if (mapOfDependentComponents[dId]) {
        mapOfDependentComponents[dId].push(id);
      } else {
        mapOfDependentComponents[dId] = [id];
      }
    });
  });

  const result: string[] = [];

  const getAllAffectedIds = (startId: string): string[] => {
    const dependents = mapOfDependentComponents[startId] ?? [];
    if ((dependents).length === 0) return [];
    dependents.forEach((dId) => {
      if (result.includes(dId)) return;
      result.push(dId);
      result.push(...getAllAffectedIds(dId));
    });
    return result;
  };

  getAllAffectedIds(startBlockId);
  return result;
};

export const runMultipleComponents = async (appId: string, componentIds: string[]): Promise<void> => {
  for (let i = 0; i < componentIds.length; i += 1) {
    await runComponent(componentIds[i]);
  }
};
