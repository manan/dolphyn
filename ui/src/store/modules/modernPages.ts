/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
/* eslint-disable no-empty-pattern */
/* eslint-disable no-useless-return */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-continue */
/* eslint-disable no-restricted-syntax */

import { cloneDeep, isEqual } from 'lodash';

import * as pagesAPI from '@/apis/pages';
import * as logger from '@/utilities/logger';
import * as constants from '@/utilities/constants';
import * as datasources from '@/utilities/datasources';
import * as blocks from '@/utilities/blocks';
import * as commandWindow from '@/utilities/commandWindow';
import * as codeForComponents from '@/utilities/codeForComponents';

import * as helpers from '@/helpers/commonFunctions';
import * as dataFunctions from '@/helpers/dataFunctions';
import * as pageConfigFunctions from '@/helpers/pageConfigFunctions';
import * as pageMetaFunctions from '@/helpers/pageMetaFunctions';
import * as pageAccessFunctions from '@/helpers/pageAccessFunctions';

import socketEditor from '@/global/socketEditor';
import type { PageObject, PageObjectAsArgument } from '@/types/main';

const findInArray = (array, pageSubtype) => {
  if (array == null) return null;
  return array.find((x) => x.pageType === 'listpage' && x.pageSubtype === pageSubtype);
};

const duplicateOutputs = (pageType, outputs, newPageId, newParentId) => {
  if (pageType !== 'output') return outputs;
  if ('tableInfo' in outputs) {
    outputs.tableInfo.id = newPageId;
    outputs.tableInfo.dataId = newPageId;
    outputs.tableInfo.parentId = newParentId;
  }
  if ('data' in outputs) {
    outputs.data.id = newPageId;
  }
  return outputs;
};

export const state = {
  allRuns: {},
  allPages: {},
  rootPages: {},
  currAnchorId: null,
  currPageId: null,
  lastPageVisted: null,
  pullingDataForPage: {},
  pageMetaSchemas: {},
  stickyMenus: [],
  stickyMenusKnowledge: {
    Environment: {
      name: 'Environment',
      displayName: 'Environment',
    },
    VariableExplorer: {
      name: 'VariableExplorer',
      displayName: 'Variable explorer',
    },
  },
};

export const getters = {
  currAnchor: (statex) => statex.allPages[statex.currAnchorId] ?? {},
  currPage: (statex) => statex.allPages[statex.currPageId] ?? {},
  currAnchorId: (statex) => statex.currAnchorId,
  currPageId: (statex) => statex.currPageId,
  lastPageVisted: (statex) => statex.lastPageVisted,
  allPages: (statex) => statex.allPages,
  allPagesList: (statex) => Object.values(statex.allPages).filter((x: any) => !x.isDeleted),
  // pageObject: (statex) => ((id) => statex.allPages[id] ?? {}),
  pageObject: (statex) => ((id, runId = null) => {
    if (runId == null) return statex.allPages[id] ?? {};
    return (statex.allRuns[runId] ?? {})[id] ?? {};
  }),
  pageType: (statex) => ((pageId) => statex.allPages[pageId]?.pageType ?? ''),
  properties: (statex) => ((id) => statex.allPages[id]?.properties ?? {}),
  contains: (statex) => ((id) => statex.allPages[id]?.properties.contains ?? []),
  dependsOn: (statex) => ((id) => statex.allPages[id]?.properties?.dependsOn ?? []),
  // outputs: (statex) => ((id) => statex.allPages[id]?.properties?.outputs ?? {}),
  outputs: (statex, gettersx) => ((id, runId = null) => {
    if (runId == null) return statex.allPages[id]?.properties?.outputs ?? {};
    return gettersx.pageObject(id, runId)?.properties?.outputs ?? {};
  }),
  codeForPage: (statex) => ((id) => statex.allPages[id]?.properties?.code ?? ''),
  codeForPageAggregate: (statex, gettersx) => ((id) => {
    if (statex.allPages[id] == null) return '';
    const { contains } = statex.allPages[id];
    if (contains == null || contains.length === 0) return gettersx.codeForPage(id) ?? '';
    let result = '';
    contains.forEach((cid) => {
      // if (gettersx.pageType(cid) !== 'code') return;
      result = `${result}\n${gettersx.codeForPageAggregate(cid)}`;
    });
    return result;
  }),
  getCodeForDataIdPages: (statex, gettersx) => ((id) => {
    const config = gettersx.configObject(id);
    const subtype = statex.allPages[id].pageSubtype;

    // handle case where data is FileUpload, if original file name is not available in config, we send back ''
    if (subtype === constants.DATA_CONFIG_FILE_UPLOAD || subtype == null) {
      if (helpers.isObjectNullOrEmpty(config)) return '';
      const { props } = config;
      if (props == null || props.length <= 1) return '';
      if (props[1].value == null) return '';

      return dataFunctions.constructCodeForFileUploadData(props[1].value);
    }

    // handle all other Data Sources
    return datasources.getCodeForDataPage(subtype, id);
  }),
  getValueFromKeyPath: (statex, gettersx) => ((id, keyPath) => {
    let value = gettersx.pageObject(id);
    for (let i = 0; i < keyPath.length; i += 1) {
      if (value === undefined) {
        break;
      }
      value = value[keyPath[i]];
    }
    return value;
  }),
  codeCalcForPage: (statex, gettersx, rootState, rootGetters) => ((id) => {
    if (statex.allPages[id] == null) return '';
    const { pageType } = statex.allPages[id];
    if (pageType === 'code' || pageType === 'block') return gettersx.codeForPageAggregate(id);
    return codeForComponents.getCodeForComponent(id, cloneDeep(statex.allPages[id]), rootGetters);
  }),
  childrenForPage: (statex) => ((id) => {
    const allPages = Object.values(
      statex.allPages,
    ).filter(
      (page: any) => page.parentId === id && !page.isDeleted,
    );
    allPages.sort(helpers.sortByUpdatedAt);
    return allPages;
  }),
  nestedBlocks: (statex, gettersx) => ((id) => {
    if (id == null) {
      id = gettersx.currPageId;
    }
    const nestedBlocks: string[] = [];
    const directBlocks = gettersx.pageObject(id)?.properties?.contains ?? [];
    directBlocks.forEach((blockId) => {
      const block = gettersx.pageObject(blockId);
      if (block.pageType === 'layout') {
        nestedBlocks.push(...gettersx.nestedBlocks(blockId));
      } else {
        nestedBlocks.push(blockId);
      }
    });
    return nestedBlocks;
  }),
  rootPageByType: (statex) => ((pageType) => findInArray(statex.rootPages.workspace, pageType) ?? {}),
  rootPagesForWorkspace: (statex) => {
    if (statex.rootPages.workspace == null) return null;
    const rootPages = statex.rootPages.workspace.map((x) => statex.allPages[x.pageId]);
    const rootPageTypes = rootPages.map((x) => x.pageSubtype);
    const correctOrder = ['block', 'model', 'api']; // removed 'data', removed 'file'
    return correctOrder.map((val) => rootPages[rootPageTypes.indexOf(val)]).filter((x) => x != null);
  },
  // this logic to get blocks can be improved
  allComponentsOld: (statex) => ((pageType) => Object.values(statex.allPages).filter((x: any) => x.pageType === pageType)),
  // we also filter on parent Id = root Page By Type.pageId and isDeleted is false
  allComponents: (statex, gettersx) => ((pageType) => {
    const results = Object.values(
      statex.allPages,
    ).filter(
      (x: any) => x.pageType === pageType && x.parentId === gettersx.rootPageByType(pageType)?.pageId && !x.isDeleted,
    );
    results.sort(helpers.sortByUpdatedAt);
    return results;
  }),
  pageMetaArray: (statex) => ((id) => {
    if (statex.allPages[id] == null) return [];
    if (helpers.isObjectNullOrEmpty(statex.allPages[id].metaData)) return [];
    if (statex.allPages[id].metaData.props == null) return [];
    return statex.allPages[id].metaData.props.filter((x) => x != null);
  }),
  metaIdArray: (statex) => ((id) => {
    if (statex.allPages[id] == null) return [];
    if (helpers.isObjectNullOrEmpty(statex.allPages[id].metaData)) return [];
    if (statex.allPages[id].metaData.props == null) return [];
    return statex.allPages[id].metaData.props.map((x) => x.key.id);
  }),
  pageMetaRow: (statex) => ((pageId, metaId) => {
    const metaIdList = statex.allPages[pageId].metaData.props.map((x) => x.key.id);
    const index = metaIdList.indexOf(metaId);
    if (index === -1) return {};
    return statex.allPages[pageId].metaData.props[index];
  }),
  pageMetaPropsForChildren: (statex) => ((pageId) => {
    if (statex.allPages[pageId] == null) return [];
    const { pageType, pageSubtype } = statex.allPages[pageId];
    if (pageType !== 'listpage') return [];

    let { privacy } = statex.allPages[pageId];
    if (privacy == null || privacy === 'public') {
      privacy = 'team';
    }
    if (statex.pageMetaSchemas[privacy] == null) return [];
    const schema = statex.pageMetaSchemas[privacy][pageSubtype];
    if (schema == null) return [];
    const result = schema.map((x) => ({
      icon: pageMetaFunctions.getIconForPageMetaType(x.type),
      title: x.key.name,
      showing: x.listViewShowing == null ? false : x.listViewShowing,
      id: x.key.id,
      fullObject: x,
    }));
    return result;
  }),
  configObject: (statex) => ((id) => statex.allPages[id]?.properties?.config ?? {}),
  configArray: (statex, gettersx) => ((id) => {
    if (commandWindow.seedBlockCommands.includes(id)) {
      const idx = commandWindow.seedBlockCommands.indexOf(id);
      let temp = [
        {
          key: {
            name: 'Description',
          },
          value: commandWindow.seedBlockInfo[idx].description,
        },
      ];
      let params = blocks.seedCodeBlocks[id].bookmarks.map((b) => ({
        key: {
          name: b.text,
        },
        value: b.info,
        type: b.type,
      }));
      params = params.filter((x) => x.value != null);
      const keyNames: string[] = [];
      const uniqueParams: any[] = [];
      params.forEach((p) => {
        if (keyNames.includes(p.key.name)) return;
        uniqueParams.push(p);
        keyNames.push(p.key.name);
      });
      temp = [...temp, ...uniqueParams];
      return temp;
    }
    if (statex.allPages[id] == null) return [];
    return gettersx.configObject(id)?.props ?? pageConfigFunctions.PAGE_CONFIG_DEFAULT(statex.allPages[id].pageType);
  }),
  configRow: (statex, gettersx) => ((pageId, configId) => {
    if (statex.allPages[pageId] == null) return {};
    if (gettersx.configObject(pageId) == null) return pageConfigFunctions.PAGE_CONFIG_DEFAULT(statex.allPages[pageId].pageType)[0];
    if (gettersx.configObject(pageId).props == null) return pageConfigFunctions.PAGE_CONFIG_DEFAULT(statex.allPages[pageId].pageType)[0];

    const configIdList = gettersx.configObject(pageId).props.map((x) => x.key.id);
    const index = configIdList.indexOf(configId);
    if (index === -1) return pageConfigFunctions.PAGE_CONFIG_DEFAULT(statex.allPages[pageId].pageType)[0];

    return gettersx.configObject(pageId).props[index];
  }),
  configInSync: (statex, gettersx) => ((id) => {
    if (statex.allPages[id] == null) return false;
    return gettersx.configObject(id)?.isInSync ?? false;
  }),
  configForAPI: (statex, gettersx) => ((id) => {
    if (statex.allPages[id] == null) return {};
    return gettersx.configObject(id)?.forAPI ?? {};
  }),
  isScheduled: (statex, gettersx) => ((id) => {
    if (statex.allPages[id] == null) return false;
    return gettersx.outputs(id)?.isScheduled ?? false;
  }),
  getIsPublic: (statex) => ((pageId) => statex.allPages[pageId].isPublic),
  createdTimestamp: (statex) => ((id) => statex.allPages[id]?.timestamps?.createdAt ?? new Date().getTime()),
  editedTimestamp: (statex) => ((id) => helpers.getEffectiveEditedTimestamp(statex.allPages[id]?.timestamps) ?? new Date().getTime()),
  createdBy: (statex) => ((id) => statex.allPages[id]?.ownerId),
  pullingDataForPage: (statex) => ((id) => {
    if (statex.pullingDataForPage[id] == null) return false;
    return statex.pullingDataForPage[id];
  }),
  pageMetaSchemasForTeam: (statex) => statex.pageMetaSchemas.team ?? {},
  annotations: (statex) => ((id) => {
    if (id == null) return {};
    if (statex.allPages[id] == null) return {};
    if (statex.allPages[id].annotations == null) return {};
    return statex.allPages[id].annotations;
  }),
  pageAnnotationsUnResolvedCount: (statex) => ((id) => {
    if (statex.allPages[id] == null) return 0;
    const { annotations } = statex.allPages[id];
    if (annotations == null) return 0;
    const interest = Object.values(annotations).filter((x) => x != null).filter((x: any) => !x.isInline && !x.isResolved);
    return interest.map((x: any) => x.comments?.length ?? 0).reduce((a, b) => a + b, 0);
  }),
  outputId: (statex, gettersx) => ((id, currentPageId) => {
    if (statex.allPages[id] == null) return null;
    const blockType = statex.allPages[id].pageType ?? '';
    if (blockType !== 'code' && blockType !== 'block') return null;
    if (blockType === 'code') return gettersx.configObject(id)?.outputId;
    if (blockType === 'block') return (gettersx.configObject(id)?.outputMap ?? {})[currentPageId];
    return null;
  }),
  inputId: (statex, gettersx) => ((id) => {
    if (statex.allPages[id] == null) return null;
    return gettersx.configObject(id)?.inputId;
  }),
  markedTextRemovalID: (statex) => statex.markedTextRemovalID,
  markTextAdditionID: (statex) => statex.markTextAdditionID,
  accessLevel: (statex) => ((id) => statex.allPages[id].accessDictForGivenUser?.access),
  permissionsObject: (statex) => ((id) => {
    if (id == null) return pageAccessFunctions.fullAccess;
    const val = statex.allPages[id]?.accessDictForGivenUser?.access;
    // console.log(`access level of current user for page ${id} is ${val}`);
    if (val == null) return pageAccessFunctions.fullAccess;
    return pageAccessFunctions.permissionsObject(val);
  }),
  stickyMenus: (statex) => statex.stickyMenus,
};

export const actions = {
  async createPage({ state: statex, commit, dispatch, rootState }, { pageId = null, parentId, pageType, pageSubtype = null, properties = { title: '' }, contains = [], metaData = {}, privacy = 'team', setAsCurrPage = false }: PageObjectAsArgument) {
    if (pageId == null) {
      pageId = helpers.guid();
    }

    const propertiesToUse = {
      ...properties,
    };

    if (pageType === 'file') {
      // need to create the first child
      const childId = helpers.guid();
      // dispatch('createPage', { pageId: childId, parentId: pageId, pageType: 'code', privacy, properties: { code: properties.code ?? '' }, setAsCurrPage: false });
      const content = [
        {
          type: 'paragraph',
        },
      ];
      const embedProps = {
        outputs: {
          md: {
            type: 'doc',
            content,
          },
          keys: [],
          textType: 'text', // text, h1, h2, h3, callout
        },
      };
      dispatch('createPage', { pageId: childId, parentId: pageId, pageType: 'embed', pageSubtype: 'md', privacy, properties: { ...embedProps }, setAsCurrPage: false });
      contains.push(childId);

      // update properties
      propertiesToUse.config = {
        ...propertiesToUse.config,
        showDefaultView: true,
      };

      propertiesToUse.code = '';
    }

    if (pageType === 'block') {
      // need to create the first child
      const childId = helpers.guid();
      dispatch('createPage', { pageId: childId, parentId: pageId, pageType: 'code', privacy, properties: { code: properties.code ?? '' }, setAsCurrPage: false });
      contains.push(childId);

      // update properties
      propertiesToUse.code = '';
    }

    const pageDict = {
      pageId,
      pageType,
      pageSubtype,
      ownerId: rootState.user.userData.userId,
      orgId: rootState.user.userData.orgId,
      parentId,
      privacy,
      teamAccess: 'fullAccess',
      iconPath: helpers.getIconForTypeAndSubType(pageType, pageSubtype),
      properties: {
        contains,
        ...propertiesToUse,
        // can have many fields depending on pageType
        // code
        // outputs
        // config
      },
      metaData,
      timestamps: {
        codeUpdatedAt: new Date().getTime(),
        createdAt: new Date().getTime(),
        updatedAt: new Date().getTime(),
      },
    };

    // if metaData is not provided, add page to vuex first and conteuct meta data
    if (helpers.isObjectNullOrEmpty(metaData)) {
      await dispatch('addPageToVuex', { page: pageDict, sync: false, isNewPage: true });
      dispatch('constructPageMetaData', { pageId: pageDict.pageId });
      await dispatch('addPageToVuex', { page: statex.allPages[pageDict.pageId], sync: true, isNewPage: true });
    } else {
      await dispatch('addPageToVuex', { page: pageDict, sync: true, isNewPage: true });
    }

    if (setAsCurrPage) {
      commit('UPDATE_PROPERTY', { name: 'currPageId', value: pageDict.pageId });
    }

    return pageDict.pageId;
  },
  async duplicatePage({ state: statex, getters: gettersx, rootState, dispatch }, { pageId, newPageId, newParentId }) {
    if (statex.allPages[pageId] == null) return null;
    const { userId, orgId } = rootState.user.userData;
    if (userId == null || orgId == null) return null;
    const pageObject = cloneDeep(statex.allPages[pageId]);

    // set id of dupicated page
    if (newPageId == null) {
      newPageId = helpers.guid();
    }
    pageObject.pageId = newPageId;

    // set parent of duplicated page
    if (newParentId != null) {
      pageObject.parentId = newParentId;
    }

    newParentId = pageObject.parentId;

    // set page ownership
    pageObject.ownerId = userId;
    pageObject.orgId = orgId;

    // set other fields like iconPth and timestamps
    pageObject.iconPath = helpers.getIconForTypeAndSubType(pageObject.pageType, pageObject.pageSubtype);
    pageObject.timestamps = {
      codeUpdatedAt: new Date().getTime(),
      createdAt: new Date().getTime(),
      updatedAt: new Date().getTime(),
    };

    // set title
    pageObject.properties.title = `Duplicate of ${pageObject.properties.title ?? 'Untitled'}`;

    // update outputs
    const outputs = duplicateOutputs(pageObject.pageType, pageObject.properties?.outputs ?? {}, pageObject.pageId, pageObject.parentId);
    outputs.isScheduled = false;

    pageObject.properties = {
      ...pageObject.properties,
      outputs,
    };

    pageObject.isPublic = false;

    // check if page has output id associated with it, if yes duplicate it
    const outputId = gettersx.outputId(pageId, newParentId);
    let newOutputId: string | null = null;
    if (outputId != null) {
      newOutputId = helpers.guid();
      dispatch('duplicatePage', { pageId: outputId, newPageId: newOutputId, newParentId });
      dispatch('setInputId', { pageId: newOutputId, inputId: newPageId });
      dispatch('constructPageMetaData', { pageId: newOutputId });
      await dispatch('addPageToVuex', { page: statex.allPages[newOutputId], sync: true, isNewPage: true });
    }

    // set contains field of duplicate page - will need to duplicate children as well
    const newContains = pageObject.properties.contains ?? [];

    for (let index = 0; index < newContains.length; index += 1) {
      const childId = newContains[index];
      if (statex.allPages[childId] == null) {
        await dispatch('getPageObjectSmart', pageId);
      }
      if (statex.allPages[childId]?.parentId !== pageId) {
        // console.log(`not going to duplicate child ${childId}`);
        // console.log(`because ${statex.allPages[childId]?.parentId}`);
        continue;
      }
      const newChildId = helpers.guid();
      // console.log(`duplicating child ${childId}, to ${newChildId}, new parent should be ${newPageId}`);
      dispatch('duplicatePage', { pageId: childId, newPageId: newChildId, newParentId: newPageId });
      newContains[index] = newChildId;
    }

    pageObject.properties.contains = [...newContains];

    // kernel for page - reset to null
    pageObject.properties.kernelId = null;

    await dispatch('addPageToVuex', { page: pageObject, sync: false });
    if (newOutputId != null) {
      dispatch('setOutputId', { pageId: newPageId, outputId: newOutputId, currentPageId: newParentId });
    }

    dispatch('constructPageMetaData', { pageId: pageObject.pageId });
    await dispatch('addPageToVuex', { page: statex.allPages[pageObject.pageId], sync: true, isNewPage: true });
    return pageObject.pageId;
  },
  // this function is for when newPageId does not yet exist - and we are creatign everything from scract by duplicating a templated page object
  async duplicatePageForTemplate({ state: statex, getters: gettersx, rootState, dispatch }, { pageObjectIncoming, newPageId, newParentId }) {
    const { userId, orgId } = rootState.user.userData;
    if (userId == null || orgId == null) return null;
    const pageObject = cloneDeep(pageObjectIncoming);

    // set id of dupicated page
    if (newPageId == null) {
      newPageId = helpers.guid();
    }
    pageObject.pageId = newPageId;

    // set parent of duplicated page
    if (newParentId != null) {
      pageObject.parentId = newParentId;
    }

    // set page ownership
    pageObject.ownerId = userId;
    pageObject.orgId = orgId;

    // set other fields like iconPth and timestamps
    pageObject.iconPath = helpers.getIconForTypeAndSubType(pageObject.pageType, pageObject.pageSubtype);
    pageObject.timestamps = {
      codeUpdatedAt: new Date().getTime(),
      createdAt: new Date().getTime(),
      updatedAt: new Date().getTime(),
    };

    // set title
    pageObject.properties.title = `Duplicate of ${pageObject.properties.title ?? 'Untitled'}`;

    // update outputs
    const outputs = duplicateOutputs(pageObject.pageType, pageObject.properties?.outputs ?? {}, pageObject.pageId, pageObject.parentId);
    pageObject.properties = {
      ...pageObject.properties,
      outputs,
    };

    // set contains field of duplicate page - will need to duplicate children as well
    const newContains = pageObject.properties.contains ?? [];
    newContains.forEach((childId, index) => {
      const childObjectIncoming = pageObject.containsPages[index];
      if (childObjectIncoming.parentId !== pageObjectIncoming.pageId) return;
      const newChildId = helpers.guid();
      dispatch('duplicatePageForTemplate', { pageObjectIncoming: childObjectIncoming, newPageId: newChildId, newParentId: newPageId });
      newContains[index] = newChildId;
    });

    pageObject.properties.contains = [...newContains];

    await dispatch('addPageToVuex', { page: pageObject, sync: false });
    dispatch('constructPageMetaData', { pageId: pageObject.pageId });
    await dispatch('addPageToVuex', { page: statex.allPages[pageObject.pageId], sync: true });
    return pageObject.pageId;
  },
  // this function is for when we have the newPageId already created -> and we are just trying to update its contains
  async extractPageForTemplate({ state: statex, getters: gettersx, rootState, dispatch }, { pageObjectIncoming, newPageId }) {
    const { userId, orgId } = rootState.user.userData;
    if (userId == null || orgId == null) return null;

    const newPageObject = statex.allPages[newPageId];
    if (newPageObject == null) return null;

    // set contains field of duplicate page - will need to duplicate children as well
    const newContains = pageObjectIncoming.properties.contains ?? [];
    newContains.forEach((childId, index) => {
      const indexInContainsPages = pageObjectIncoming.containsPages.map((p) => p.pageId).indexOf(childId);
      const childObjectIncoming = pageObjectIncoming.containsPages[indexInContainsPages];
      if (childObjectIncoming.parentId !== pageObjectIncoming.pageId) return;
      const newChildId = helpers.guid();
      dispatch('duplicatePageForTemplate', { pageObjectIncoming: childObjectIncoming, newPageId: newChildId, newParentId: newPageId });
      newContains[index] = newChildId;
    });

    newPageObject.properties.contains = [...newContains];

    await dispatch('addPageToVuex', { page: newPageObject, sync: true });
    return newPageObject.pageId;
  },
  setOutputId({ state: statex, getters: gettersx, dispatch }, { pageId, outputId, currentPageId, isInApp = false }) {
    if (statex.allPages[pageId] == null) return;
    const blockType = gettersx.pageObject(pageId).pageType ?? '';
    if (blockType !== 'code' && blockType !== 'block') return;

    if (blockType === 'code') {
      if (gettersx.configObject(pageId)?.outputId === outputId) return;
      dispatch('updateConfig', {
        pageId,
        config: {
          outputId,
        },
        isInApp,
      });
      return;
    }

    const outputMap = gettersx.configObject(pageId)?.outputMap ?? {};
    if (outputMap[currentPageId] === outputId) return;
    outputMap[currentPageId] = outputId;

    if (blockType === 'block') {
      dispatch('updateConfig', {
        pageId,
        config: {
          outputMap,
        },
        isInApp,
      });
    }
  },
  setInputId({ dispatch }, { pageId, inputId, isInApp = false }) {
    dispatch('updateConfig', {
      pageId,
      config: {
        inputId,
      },
      isInApp,
    });
  },
  savePageInDB({ state: statex, rootState }, { pageId, keys = [], isNewPage = false }) {
    if (statex.allPages[pageId] == null) return;
    const data = {
      user: rootState.user.userData,
      ...statex.allPages[pageId],
      room: pageId,
      keys,
    };
    socketEditor.sendPageData(data);
    // Broadcast changes to everyone else
    if (isNewPage) {
      const changeData = {
        event: {
          type: 'create',
          keyPath: [],
          newValue: data,
          oldValue: null,
        },
        userId: rootState.user.userData.userId,
        objectId: pageId,
        versionId: '?',
        room: pageId,
        orgId: rootState.user.userData.orgId,
      };
      socketEditor.sendChanges(changeData);
      // console.log('Sent create event to socket', changeData);
    }
  },
  async addPageToVuex({ state: statex, getters: gettersx, commit, dispatch, rootState }, { page, keys = [], replace = false, sync = false, isNewPage = false }) {
    if (page == null || page.pageId == null) return;
    if (replace) {
      commit('REPLACE_PAGE', page);
    } else {
      commit('ADD_PAGE_TO_ALL_PAGES', page);
    }
    if (isNewPage && page.parentId === gettersx.currPageId) {
      socketEditor.joinRoom(page.pageId, rootState.user.userData);
    }
    if (sync) {
      dispatch('savePageInDB', { pageId: page.pageId, keys, isNewPage });
    }
  },
  async addComplexPageToVuex({ dispatch }, { page }) {
    if (page == null) return;
    console.log('adding complex page');
    const { containsPages, ...corePage } = page;
    await dispatch('addPageToVuex', { page: corePage });
    // add child pages as well if they exist
    if (containsPages != null) {
      console.log(`adding children pages for ${page.pageId}, num children is ${containsPages.length}`);
      containsPages.forEach(async (childPage) => {
        // console.log(`child is ${childPage.pageId}`);
        await dispatch('addPageToVuex', { page: childPage });
      });
    }
  },
  async addCachedPageToVuex({ dispatch, state: statex }, { page }) {
    if (page == null) return;
    await dispatch('addPageToVuex', { page });
    if (page.properties.contains == null) return;
    page.properties.contains.forEach(async (childId) => {
      if (statex.allPages[childId] != null) return; // if child is already in vuex, nothing to do
      // retirve child from cache - and if it is not null, add it to vuex
      // if (child == null) return; // DEBT - need to send for this page object if cache does not have it either
      // await dispatch('addPageToVuex', { page: child });
    });
  },
  updateContains({ state: statex, dispatch }, { pageId, contains, sync = true }) {
    dispatch('updateProperties', { pageId, properties: { contains }, replace: false, sync });
    // console.log('inside update contains');
  },
  updateParentId({ state: statex, dispatch }, { pageId, parentId, sync = true }) {
    dispatch('update', { pageId, keyPath: ['parentId'], newValue: parentId, sync });
  },
  update({ state: statex, getters: gettersx, dispatch, rootState, commit }, { pageId, keyPath = [], newValue, sync = true, isInApp = false, shouldUndo = true }) {
    const page = statex.allPages[pageId];
    if (page == null) {
      console.log(`page for ${pageId} is null`);
      return;
    }
    const oldValue = gettersx.getValueFromKeyPath(pageId, keyPath);
    commit('UPDATE_PAGE_BY_KEYPATH', { page, keyPath, value: newValue });
    if (isInApp) {
      console.log('isInApp');
      dispatch('addPageToVuex', { page, sync: false });
      return;
    }
    dispatch('addPageToVuex', { page, sync });
    if (sync) {
      dispatch('sendChangeEventToSocket', { keyPath, oldValue, newValue, pageId, shouldUndo });
    }
    if (keyPath[0] !== 'timestamps') {
      dispatch('updateTimestampsBubbleUp', { pageId: page.pageId, keys: ['codeUpdatedAt'] });
    }
  },
  updateProperties({ state: statex, dispatch }, { pageId, properties, replace = false, sync = true, isInApp = false }) {
    // console.log(`inside update properties for page id ${pageId}, ${isInApp}, ${forceSync}`);
    let page = statex.allPages[pageId];
    if (page == null) {
      console.log(`page for ${pageId} is null`);
      return;
    }
    const newDict = { properties: { } };
    if (replace) {
      // hard replace
      newDict.properties = {
        ...properties,
      };
    } else {
      // soft update
      newDict.properties = {
        ...page.properties,
        ...properties,
      };
    }

    page = {
      ...page,
      ...newDict,
    };

    // for (const property in properties) {
    //   dispatch('update', { pageId, keyPath: ['properties', property], newValue: newDict.properties[property], sync, forceSync, isInApp });
    // }
    Object.keys(properties).forEach((property) => {
      dispatch('update', { pageId, keyPath: ['properties', property], newValue: newDict.properties[property], sync, isInApp });
    });
  },
  updateOutputs({ state: statex, dispatch }, { pageId, outputs, replace = false, sync = true, isInApp = false }) {
    const page = statex.allPages[pageId];
    if (page == null) {
      // console.log(`page for ${pageId} is null`);
      return;
    }
    const tempDict = { outputs: {} };
    if (replace) {
      // hard replace
      tempDict.outputs = {
        ...outputs,
      };
    } else {
      // soft update
      tempDict.outputs = {
        ...page.properties.outputs,
        ...outputs,
      };
    }
    // if (isEqual(tempDict.outputs, page.properties?.outputs)) return;

    dispatch('updateProperties', { pageId, properties: tempDict, replace: false, sync, isInApp });
    // const newDict = {};
    // newDict.properties = {
    //   ...page.properties,
    //   ...tempDict,
    // };
    // page = {
    //   ...page,
    //   ...newDict,
    // };

    // dispatch('addPageToVuex', { page, sync: false });
    // if (isInApp) return;
    // dispatch('updateTimestampsBubbleUp', { pageId: page.pageId, keys: ['outputsUpdatedAt'] });
  },
  updateTableInfo({ state: statex, dispatch }, { pageId, tableInfo, replace = false, sync = true }) {
    const page = statex.allPages[pageId];
    if (page == null) {
      // console.log(`page for ${pageId} is null`);
      return;
    }
    const tempDict = { tableInfo: {} };
    if (replace) {
      // hard replace
      tempDict.tableInfo = {
        ...tableInfo,
      };
    } else {
      // soft update
      tempDict.tableInfo = {
        ...page.properties?.outputs?.tableInfo,
        ...tableInfo,
      };
    }
    if (isEqual(tableInfo, page.properties?.outputs?.tableInfo)) return;
    if (isEqual(tempDict.tableInfo, page.properties?.outputs?.tableInfo)) return;
    dispatch('updateOutputs', { pageId, outputs: tempDict, replace: false, sync });
  },
  updateConfig({ state: statex, dispatch }, { pageId, config, replace = false, sync = true, isInApp = false }) {
    // console.log(`updating config for page ${pageId}`);
    const page = statex.allPages[pageId];
    if (page == null) {
      // console.log(`page for ${pageId} is null`);
      return;
    }
    const tempDict = { config: {} };
    if (replace) {
      // hard replace
      tempDict.config = {
        ...config,
      };
    } else {
      // soft update
      tempDict.config = {
        ...page.properties.config,
        ...config,
      };
    }
    dispatch('updateProperties', { pageId, properties: tempDict, sync, isInApp });
  },
  updateTimestampsBubbleUp({ state: statex, dispatch }, { pageId, keys = [] }) {
    const page = statex.allPages[pageId];
    if (page == null) return;
    dispatch('updateTimestamps', { pageId, keys });
    const { parentId } = page;
    if (parentId == null || statex.allPages[parentId] == null) return;
    if (statex.allPages[parentId].pageType === 'listpage') return;
    dispatch('updateTimestampsBubbleUp', { pageId: parentId, keys });
  },
  updateTimestamps({ state: statex, dispatch }, { pageId, keys = [], sync = true }) {
    const page = statex.allPages[pageId];
    if (page == null) return;
    const newTime = new Date().getTime();
    // page.timestamps.updatedAt = newTime;
    for (let i = 0; i < keys.length; i += 1) {
      // dispatch('update', { pageId, keyPath: ['timestamps', keys[i]], newValue: newTime, sync: false, forceSync: true });
      page.timestamps[keys[i]] = newTime;
    }

    dispatch('addPageToVuex', { page, keys, sync });
  },
  sendCodeForPage({}, data) {
    socketEditor.sendCodeForPage(data);
  },
  sendChangeEventToSocket({ rootState, dispatch, getters: gettersx }, { keyPath, oldValue, newValue, pageId, shouldUndo }) {
    const changeData = {
      event: {
        type: 'change',
        keyPath,
        newValue,
        oldValue,
      },
      userId: rootState.user.userData.userId,
      objectId: pageId,
      versionId: '?',
      room: pageId,
      orgId: rootState.user.userData.orgId,
    };
    if (shouldUndo) {
      dispatch('undoManager/addAction', { id: gettersx.currPageId, action: changeData }, { root: true });
    }
    socketEditor.sendChanges(changeData);
    // console.log(`Sent edit event to socket with page ${pageId}`, changeData.event.keyPath);
  },
  clearCurrPage({ commit }) {
    commit('UPDATE_PROPERTY', { name: 'currPageId', value: null });
  },
  setCurrPageId({ commit }, { pageId }) {
    if (pageId == null) return;
    commit('UPDATE_PROPERTY', { name: 'currPageId', value: pageId });
  },
  setCurrentPageToClickedPage({ commit, state: statex }, pageId) {
    const page = statex.allPages[pageId];
    if (page == null) return;
    commit('UPDATE_PROPERTY', { name: 'currPageId', value: pageId });
  },
  async savePageName({ commit, rootState, dispatch }, { pageId, name, isTablePage = false }) {
    // DEBT - fix this api call with the new data model
    const success = await pagesAPI.updatePageInDB(
      pageId,
      'rename',
      { name },
      rootState.user.userData,
    );
    if (isTablePage) return;
    // console.log(`updating name for ${pageId} to ${name}`);
    dispatch('updateProperties', { pageId, properties: { title: name }, sync: true });
  },
  async getPageAccessFromDB({ state: statex, dispatch, rootState }, { pageId, parentId }) {
    const result = await pagesAPI.getPageAccessFromDB(pageId, parentId, rootState.user.userData);
    const { access, accessDictForGivenUser, accessAllowedForGivenUser } = result;
    let page = cloneDeep(statex.allPages[pageId]);
    page = {
      ...page,
      access,
      accessDictForGivenUser,
      accessAllowedForGivenUser,
    };

    dispatch('addPageToVuex', { page });
  },
  async getPageObject({ state: statex, dispatch, commit, rootState }, { pageId, depth = 'basic', quickReturn = false }) {
    const newDict = {};
    if (!quickReturn) {
      newDict[pageId] = true;
      commit('UPDATE_NESTED_PROPERTY', { name: 'pullingDataForPage', value: newDict });
    }

    const { page, status } = await pagesAPI.getPageFromDB(pageId, rootState.user.userData, depth);
    console.log(page);
    if (!quickReturn) {
      dispatch('addComplexPageToVuex', { page });
      newDict[pageId] = false;
      commit('UPDATE_NESTED_PROPERTY', { name: 'pullingDataForPage', value: newDict });
    }

    // if page returned from API call is null but pageId has some entry in state, return the page in state
    if (page == null && statex.allPages[pageId] != null) {
      return { page: statex.allPages[pageId], status };
    }

    return { page, status };
  },
  async getPageObjectSmart({ state: statex, dispatch }, pageId) {
    // logger.log('getting pageObject from vuex first');
    const pageObject = statex.allPages[pageId];
    // logger.log('just got it from vuex - not sure if its null');
    // logger.log(`${pageObject == null}, ${pageObject?.access == null}, ${pageObject?.breadcrumbs == null}`);
    if (pageObject == null || pageObject?.access == null || pageObject?.breadcrumbs == null) {
      const cachedResult: any = null;
      if (cachedResult == null || cachedResult?.access == null || cachedResult?.breadcrumbs == null) {
        // logger.log(`querying advanced page for ${pageId}, because ${pageObject == null}, ${pageObject?.access == null}, ${pageObject?.breadcrumbs == null}`);
        const result = await dispatch('getPageObject', { pageId, depth: 'advanced' });
        // logger.log('completing querying page object advaned');
        return result;
      }
      // console.log('cache is available, returning it');
      dispatch('addCachedPageToVuex', { page: cachedResult });
      return cachedResult;
    }
    if (pageObject != null) {
      // logger.log(`page exists in vuex, returning it ${pageId}`);
      return { page: pageObject, status: 200 };
    }
    const cachedResult = null;
    if (cachedResult != null) {
      // console.log('cache is available, returning it');
      // dispatch('getPageObject', { pageId, depth: 'basic' }); // send for the latest object anyway
      dispatch('addCachedPageToVuex', { page: cachedResult });
      return cachedResult;
    }

    // console.log('no cache found for this page, querying basic page');
    const result = await dispatch('getPageObject', { pageId, depth: 'basic' });
    return result;
  },
  async setAllRootPageObjects({ dispatch, getters: gettersx, rootState }) {
    const pageTypes = ['file', 'block', 'api', 'data', 'model'];
    pageTypes.forEach(async (pt) => {
      const { pageId } = gettersx.rootPageByType(pt);
      const { page } = await pagesAPI.getPageFromDB(pageId, rootState.user.userData);
      if (page != null) {
        dispatch('addPageToVuex', { page });
      }
    });
  },
  async fetchAllPagesForParent({ commit, dispatch, rootState }, { parentId, parentPageSubtype }) {
    const newDict = {};
    newDict[parentId] = true;
    commit('UPDATE_NESTED_PROPERTY', { name: 'pullingDataForPage', value: newDict });
    const userObj = rootState.user.userData;
    const parentObj = { parentId, parentPageSubtype };
    const allPages = await pagesAPI.getAllPagesFromDB(userObj, parentObj);
    newDict[parentId] = false;
    commit('UPDATE_NESTED_PROPERTY', { name: 'pullingDataForPage', value: newDict });
    if (allPages != null) {
      allPages.forEach((page) => {
        dispatch('addPageToVuex', { page });
      });
    }
  },
  async fetchAllPagesForParentAnonymous({ commit, dispatch }, { parentId, parentPageSubtype, userId, orgId }) {
    const newDict = {};
    newDict[parentId] = true;
    commit('UPDATE_NESTED_PROPERTY', { name: 'pullingDataForPage', value: newDict });
    const parentObj = { parentId, parentPageSubtype };
    const allPages = await pagesAPI.getAllPagesFromDB({ userId, orgId }, parentObj);
    newDict[parentId] = false;
    commit('UPDATE_NESTED_PROPERTY', { name: 'pullingDataForPage', value: newDict });
    if (allPages != null) {
      allPages.forEach((page) => {
        dispatch('addPageToVuex', { page });
      });
    }
  },
  async fetchAllPagesForParentNoVuex({ rootState }, { parentId, parentPageSubtype }) {
    const userObj = rootState.user.userData;
    const parentObj = { parentId, parentPageSubtype };
    const allPages = await pagesAPI.getAllPagesFromDB(userObj, parentObj);
    return allPages;
  },
  async fetchAllPagesForRoot({ commit, dispatch, rootState }) {
    const allPages = await pagesAPI.getAllPagesFromDBForRoot(rootState.user.userData);
    if (allPages != null) {
      commit('UPDATE_NESTED_PROPERTY', { name: 'rootPages', value: allPages });
      if (allPages.workspace != null) {
        allPages.workspace.forEach((page) => {
          dispatch('addPageToVuex', { page });
        });
      }
      if (allPages.private != null) {
        allPages.private.forEach((page) => {
          dispatch('addPageToVuex', { page });
        });
      }
    }
  },
  async fetchAllPagesForRootAnonymous({ commit, dispatch }, { userId, orgId }) {
    const allPages = await pagesAPI.getAllPagesFromDBForRoot({ userId, orgId });
    if (allPages != null) {
      commit('UPDATE_NESTED_PROPERTY', { name: 'rootPages', value: allPages });
      if (allPages.workspace != null) {
        allPages.workspace.forEach((page) => {
          dispatch('addPageToVuex', { page });
        });
      }
      if (allPages.private != null) {
        allPages.private.forEach((page) => {
          dispatch('addPageToVuex', { page });
        });
      }
    }
  },
  setCurrAnchor({ commit }, page) {
    const id = page?.pageId;
    commit('UPDATE_PROPERTY', { name: 'currAnchorId', value: id });
  },
  async fetchPageListByType({ dispatch, rootState }, { pageType, depth = 'basic' }) {
    const allResults = await pagesAPI.getPageList(rootState.user.userData, { pageType, depth });
    if (allResults != null) {
      allResults.forEach((page) => {
        dispatch('addComplexPageToVuex', { page });
      });
    }
  },
  async fetchPageListForDemo({ dispatch }) {
    const allResults = await pagesAPI.getPageListForDemo();
    if (allResults != null) {
      allResults.forEach((page) => {
        dispatch('addComplexPageToVuex', { page });
      });
    }
  },
  async fetchAllDataList({ dispatch, getters: gettersx, rootState }) {
    const userObj = rootState.user.userData;
    const { pageId, pageSubtype } = gettersx.rootPageByType('data');
    const parentObj = {
      parentId: pageId,
      parentPageSubtype: pageSubtype,
    };
    const allDataList = await pagesAPI.getAllPagesFromDB(userObj, parentObj);
    if (allDataList !== null) {
      allDataList.forEach((page) => {
        dispatch('addPageToVuex', { page });
      });
    }
  },
  async fetchAllModels({ dispatch, getters: gettersx, rootState }) {
    const userObj = rootState.user.userData;
    const { pageId, pageSubtype } = gettersx.rootPageByType('model');
    const parentObj = {
      parentId: pageId,
      parentPageSubtype: pageSubtype,
    };
    const allModelList = await pagesAPI.getAllPagesFromDB(userObj, parentObj);

    if (allModelList !== null) {
      allModelList.forEach((page) => {
        dispatch('addPageToVuex', { page });
      });
    }
  },
  async deletePage({ state: statex, dispatch, commit, rootState }, pageId) {
    pagesAPI.deletePageInDBNotAsync(pageId, rootState.user.userData);
    // commit('REMOVE_PAGE', pageId);
    dispatch('update', { pageId, keyPath: ['isDeleted'], newValue: true });
    // const page = statex.allPages[pageId];
    // dispatch('update', { page, })
    // page.isDeleted = true;
    // dispatch('addPageToVuex', { page });
  },
  async deletePageInDBNotAsync({ state: statex, rootState, dispatch }, pageId) {
    pagesAPI.deletePageInDBNotAsync(pageId, rootState.user.userData);
    const page = statex.allPages[pageId];
    page.isDeleted = true;
    dispatch('addPageToVuex', { page });
  },
  setPageName({ dispatch }, { pageId, name }) {
    dispatch('updateProperties', { pageId, properties: { title: name }, sync: true });
  },
  async changeSharingForPage({ rootState, state: statex, dispatch }, { pageId, isPublic, publicPermissions }) {
    const success = await pagesAPI.updatePageInDB(
      pageId,
      'share',
      { isPublic, publicPermissions },
      rootState.user.userData,
    );
    if (success) {
      if (statex.allPages[pageId] != null) {
        const page = statex.allPages[pageId];
        dispatch('update', { pageId, keyPath: ['isPublic'], newValue: isPublic });
        dispatch('update', { pageId, keyPath: ['publicPermissions'], newValue: publicPermissions });
        const newDict: any = {};
        newDict.isPublic = isPublic;
        newDict.publicPermissions = publicPermissions;
        dispatch('update', { pageId, keyPath: ['access', 'public'], newValue: newDict });
        // statex.allPages[pageId].isPublic = isPublic;
        // statex.allPages[pageId].publicPermissions = publicPermissions;
        // statex.allPages[pageId].access.public.isPublic = isPublic;
        // statex.allPages[pageId].access.public.publicPermissions = publicPermissions;
      }
    }
    return success;
  },
  async sharePageWithSomeone({ state: statex, rootState }, { pageId, entityId, entityType, access }) {
    await pagesAPI.updatePageInDB(
      pageId,
      'access',
      { entityId, entityType, access },
      rootState.user.userData,
    );
    const currVal = statex.allPages[pageId].access[entityType][entityId];
    const newDict = {
      access,
    };
    statex.allPages[pageId].access[entityType][entityId] = {
      ...currVal,
      ...newDict,
    };
  },
  async fetchAllPageMetaSchemas({ commit, rootState }) {
    const allSchemas = await pagesAPI.getAllPageMetaSchemas(rootState.user.userData);
    if (allSchemas != null) {
      commit('UPDATE_NESTED_PROPERTY', { name: 'pageMetaSchemas', value: allSchemas });
    }
  },
  async fetchAllPageMetaSchemasAnonymous({ commit }, { userId, orgId }) {
    const allSchemas = await pagesAPI.getAllPageMetaSchemas({ userId, orgId });
    if (allSchemas != null) {
      commit('UPDATE_NESTED_PROPERTY', { name: 'pageMetaSchemas', value: allSchemas });
    }
  },
  async updatePageMetaSchema({ state: statex, commit }, { type, privacy, schema }) {
    // console.log(`updating page meta schema for ${type}`);
    const newDict = {};
    newDict[privacy] = statex.pageMetaSchemas[privacy];

    if (newDict[privacy] == null) return;

    const existingSchema = newDict[privacy][type];
    if (existingSchema != null) {
      const existingSchemaIds = existingSchema.map((a) => a.key.id);
      schema.forEach((x, idx) => {
        const existingIdx = existingSchemaIds.indexOf(x.key.id);
        if (existingIdx >= 0) {
          schema[idx].listViewShowing = existingSchema[existingIdx].listViewShowing;
        } else {
          schema[idx].listViewShowing = false;
        }
      });
    }

    const tempDict = {};
    tempDict[type] = schema;
    newDict[privacy] = {
      ...newDict[privacy],
      ...tempDict,
    };
    commit('UPDATE_NESTED_PROPERTY', { name: 'pageMetaSchemas', value: newDict });
  },
  updatePageMetaDataArray({ state: statex, dispatch }, { pageId, value }) {
    // console.log(`updating page meta data array for ${pageId}, ${value}`);
    const tempDict = { props: value };
    const page = cloneDeep(statex.allPages[pageId]);
    page.metaData = {
      ...page.metaData,
      ...tempDict,
    };
    dispatch('update', { pageId, keyPath: ['metaData', 'props'], newValue: value });
    // dispatch('addPageToVuex', { page });
    // console.log(`inside update page meta data array, ${value.length}`);
    // dispatch('addPageToVuex', { page, sync: true, replace: true });
  },
  constructPageMetaData({ state: statex, getters: gettersx, dispatch, rootState }, { pageId, save = true }) {
    // console.log(`constructing page meta data for ${pageId}`);
    const { allUsers } = rootState.user;
    const { pageType } = statex.allPages[pageId];
    let { privacy } = statex.allPages[pageId];
    if (privacy == null || privacy === 'public') {
      privacy = 'team';
    }
    const props = cloneDeep(gettersx.pageMetaArray(pageId));
    const metaIds = props.map((x) => x.key.id);

    let metaSchema = [];
    if (statex.pageMetaSchemas[privacy] != null) {
      metaSchema = statex.pageMetaSchemas[privacy][pageType];
      if (metaSchema == null) {
        metaSchema = [];
      }
    }

    const newProps: any[] = [];
    metaSchema.forEach((x: any) => {
      const idx = metaIds.indexOf(x.key.id);
      let tempProp;
      if (idx >= 0) {
        tempProp = pageMetaFunctions.updateExistingProp(props, idx, x, statex.allPages[pageId], allUsers);
      } else {
        tempProp = pageMetaFunctions.addNewProp(x, statex.allPages[pageId], allUsers);
      }
      newProps.push(tempProp);
    });

    if (isEqual(props, newProps)) return;

    dispatch('updatePageMetaDataArray', { pageId, value: newProps });
    if (save) {
      dispatch('savePageMetaInDB', { pageId });
    }
  },
  updatePageMetaRow({ state: statex, getters: gettersx, dispatch }, { pageId, metaObject, changedValue = false }) {
    const metaDataArray = gettersx.pageMetaArray(pageId);
    const metaId = metaObject.key.id;
    const metaIdList = metaDataArray.map((x) => x.key.id);
    const index = metaIdList.indexOf(metaId);

    let hasEdited = false;

    if (index === -1) {
      metaDataArray.push(metaObject);
    } else {
      // if new object is not differnt, dont update - just return
      if (isEqual(metaObject, metaDataArray[index])) return;
      // if we go from null value to empty value, update it - but dont change timestamps
      if (metaDataArray[index].value == null && metaObject.value === '') {
        hasEdited = false;
      } else {
        hasEdited = true;
      }
      metaDataArray[index] = {
        ...metaDataArray[index],
        ...metaObject,
      };
    }

    dispatch('updatePageMetaDataArray', { pageId, value: metaDataArray });
    dispatch('savePageMetaInDB', { pageId });

    // need to update page meta schema as well
    const { pageType } = statex.allPages[pageId];
    let { privacy } = statex.allPages[pageId];
    if (privacy == null || privacy === 'public') {
      privacy = 'team';
    }
    dispatch('updatePageMetaSchema', { type: pageType, privacy, schema: metaDataArray });
    dispatch('savePageSchemaInDB', { pageId });

    // if changedValue is true and and edit to the value actually happened - treat as a code update change
    // this will make sure it udpates the "edited at" timestamp
    if (hasEdited && changedValue) {
      dispatch('updateTimestampsBubbleUp', { pageId, keys: ['codeUpdatedAt'] });
    }
  },
  deletePageMetaRow({ state: statex, getters: gettersx, dispatch }, { pageId, metaId }) {
    let metaDataArray = gettersx.pageMetaArray(pageId);
    const metaIdList = metaDataArray.map((x) => x?.key?.id);
    const index = metaIdList.indexOf(metaId);
    if (index === -1) return;

    metaDataArray.splice(index, 1);
    metaDataArray = metaDataArray.filter((x) => x != null);
    dispatch('updatePageMetaDataArray', { pageId, value: metaDataArray });
    dispatch('savePageMetaInDB', { pageId });

    // need to update page meta schma as well
    const { pageType } = statex.allPages[pageId];
    let { privacy } = statex.allPages[pageId];
    if (privacy == null || privacy === 'public') {
      privacy = 'team';
    }
    dispatch('updatePageMetaSchema', { type: pageType, privacy, schema: metaDataArray });
    dispatch('savePageSchemaInDB', { pageId });
  },
  // reorder pageMeta Array - value is the new array of objects
  reorderPageMeta({ state: statex, commit, dispatch }, { pageId, value }) {
    dispatch('updatePageMetaDataArray', { pageId, value });
    dispatch('savePageMetaInDB', { pageId });

    // need to update page meta schema as well
    const { pageType } = statex.allPages[pageId];
    let { privacy } = statex.allPages[pageId];
    if (privacy == null || privacy === 'public') {
      privacy = 'team';
    }
    dispatch('updatePageMetaSchema', { type: pageType, privacy, schema: value });
    dispatch('savePageSchemaInDB', { pageId });
  },
  reorderPageMetaSchemaFromPropsForChildren({ state: statex, dispatch }, { pageId, schema }) {
    const { pageSubtype } = statex.allPages[pageId];
    let { privacy } = statex.allPages[pageId];
    if (privacy == null || privacy === 'public') {
      privacy = 'team';
    }
    dispatch('updatePageMetaSchema', { type: pageSubtype, privacy, schema });
    dispatch('savePageSchemaInDB', { pageId });
  },
  savePageMetaInDB({ state: statex, rootState, dispatch }, { pageId }) {
    if (helpers.isObjectNullOrEmpty(rootState.user.userData)) return;

    // below - we update the updated at timestamp as well as the page meta edited at value - this is debatable
    // updating the updated at timestamp as well
    const page = statex.allPages[pageId];
    if (page == null) return;
    // const newTime = new Date().getTime();
    // page.timestamps.updatedAt = newTime;
    dispatch('addPageToVuex', { page, sync: false });

    // actually sending the socket event
    socketEditor.sendPageMetaData(
      {
        ...statex.allPages[pageId],
        user: rootState.user.userData,
      },
    );
  },
  savePageSchemaInDB({ state: statex, rootState }, { pageId }) {
    if (helpers.isObjectNullOrEmpty(rootState.user.userData)) return;
    let privacy = statex.allPages[pageId]?.privacy;
    if (privacy == null || privacy === 'public') {
      privacy = 'team';
    }
    const schema = statex.pageMetaSchemas[privacy];
    // DEBT - connect this to backend
    socketEditor.sendPageSchemaData(
      {
        pageId,
        schema,
        user: rootState.user.userData,
        privacy,
      },
    );
  },
  updateListViewShowingProp({ state: statex, commit, dispatch }, { pageId, propId, showing }) {
    if (statex.allPages[pageId] == null) return;

    const { pageSubtype } = statex.allPages[pageId];
    let { privacy } = statex.allPages[pageId];
    if (privacy == null || privacy === 'public') {
      privacy = 'team';
    }

    const type = pageSubtype;
    const id = propId;
    if (statex.pageMetaSchemas[privacy] == null) return;

    const schema = statex.pageMetaSchemas[privacy][type];
    if (schema == null) return;
    const schemaIds = schema.map((x) => x.key.id);
    const idx = schemaIds.indexOf(id);
    if (idx === -1) return;
    schema[idx].listViewShowing = showing;
    const newDict = {};
    newDict[privacy] = statex.pageMetaSchemas[privacy];
    const tempDict = {};
    tempDict[type] = schema;
    newDict[privacy] = {
      ...newDict[privacy],
      ...tempDict,
    };
    commit('UPDATE_NESTED_PROPERTY', { name: 'pageMetaSchemas', value: newDict });
    dispatch('savePageSchemaInDB', { pageId });
  },
  updatePageConfigArray({ getters: gettersx, dispatch }, { pageId, value }) {
    const tempDict = { props: value };
    let config = cloneDeep(gettersx.configObject(pageId));
    config = {
      ...config,
      ...tempDict,
    };
    dispatch('updateConfig', { pageId, config });
  },
  updatePageConfigInSync({ getters: gettersx, dispatch }, { pageId, flag }) {
    const tempDict = { isInSync: flag };
    let config = cloneDeep(gettersx.configObject(pageId));
    config = {
      ...config,
      ...tempDict,
    };
    dispatch('updateConfig', { pageId, config });
  },
  updateDataPageConfigRow({ state: statex, getters: gettersx, dispatch }, { pageId, configObject }) {
    let configArray = gettersx.configArray(pageId);
    const configId = configObject.key.id;
    const configIdList = configArray.map((x) => x.key.id);
    const index = configIdList.indexOf(configId);
    let newAdd: any[] = [];
    let emptyType = false;
    let icon;
    let subtype;
    if (configObject.type === constants.DATA_CONFIG_TYPE_DATASOURCE) {
      if (configObject.value.length > 0) {
        emptyType = false;
        subtype = configObject.value[0].name;
        newAdd = datasources.getConfigProps(subtype);
      } else {
        emptyType = true;
        subtype = null;
        newAdd = [];
      }
      icon = helpers.getIconForTypeAndSubType('data', subtype);
      const page = cloneDeep(statex.allPages[pageId]);
      page.pageSubtype = subtype;
      page.iconPath = icon;
      dispatch('addPageToVuex', { page });
    }
    if (index === -1) {
      configArray.push(configObject);
    } else {
      configArray[index] = {
        ...configArray[index],
        ...configObject,
      };
    }
    if (emptyType) {
      configArray = [configArray[index]];
    }
    if (newAdd.length > 0) {
      configArray = [configArray[index], ...newAdd];
    }
    dispatch('updatePageConfigArray', { pageId, value: configArray });
    dispatch('updatePageConfigInSync', { pageId, flag: false });
    dispatch('savePageMetaInDB', { pageId });
  },
  updateApiPageConfigRow({ state: statex, getters: gettersx, dispatch }, { pageId, configObject }) {
    const configArray = gettersx.configArray(pageId);
    const configId = configObject.key.id;
    const configIdList = configArray.map((x) => x.key.id);
    const index = configIdList.indexOf(configId);
    let icon;
    let subtype;
    if (configObject.type === constants.API_CONFIG_TYPE_MODEL) {
      if (configObject.value.length > 0) {
        subtype = configObject.value[0].pageSubtype;
      } else {
        subtype = null;
      }
      icon = helpers.getIconForTypeAndSubType('api', subtype);
      const page = cloneDeep(statex.allPages[pageId]);
      page.pageSubtype = subtype;
      page.iconPath = icon;
      dispatch('addPageToVuex', { page });
    }
    if (index === -1) {
      configArray.push(configObject);
    } else {
      configArray[index] = {
        ...configArray[index],
        ...configObject,
      };
    }
    dispatch('updatePageConfigArray', { pageId, value: configArray });
    dispatch('savePageMetaInDB', { pageId });
  },
  updateBlockPageConfigRow({ getters: gettersx, dispatch }, { pageId, configObject }) {
    const configArray = gettersx.configArray(pageId);
    const configId = configObject.key.id;
    const configIdList = configArray.map((x) => x.key.id);
    const index = configIdList.indexOf(configId);
    if (index === -1) {
      configArray.push(configObject);
    } else {
      configArray[index] = {
        ...configArray[index],
        ...configObject,
      };
    }
    dispatch('updatePageConfigArray', { pageId, value: configArray });
    dispatch('savePageMetaInDB', { pageId });
  },
  // if a configRow exists with the given configId for given pageId, remove it
  removePageConfigRow({ getters: gettersx, dispatch }, { pageId, configId }) {
    const configArray = gettersx.configArray(pageId);
    const configIdList = configArray.map((x) => x.key.id);
    const index = configIdList.indexOf(configId);
    if (index === -1) return;
    configArray.splice(index, 1);
    dispatch('updatePageConfigArray', { pageId, value: configArray });
    dispatch('savePageMetaInDB', { pageId });
  },
  // if a configRow exists with the key.id in oldConfigObject, replace it safely with the newConfigObject
  // easy way to change the key name, update key id etc
  renameKeyInPageConfigRow({ getters: gettersx, dispatch }, { pageId, oldConfigObject, newConfigObject }) {
    const configArray = gettersx.configArray(pageId);
    const configId = oldConfigObject.key.id;
    const configIdList = configArray.map((x) => x.key.id);
    const index = configIdList.indexOf(configId);
    if (index === -1) return;
    configArray[index] = {
      ...configArray[index],
      ...newConfigObject,
    };
    dispatch('updatePageConfigArray', { pageId, value: configArray });
    dispatch('savePageMetaInDB', { pageId });
  },
  constructPageConfig({ getters: gettersx, dispatch, state: statex }, pageId) {
    if (statex.allPages[pageId] == null) return;
    if (helpers.isObjectNullOrEmpty(gettersx.configObject(pageId))) {
      const value = pageConfigFunctions.PAGE_CONFIG_DEFAULT(statex.allPages[pageId].pageType);
      if (value.length === 0) return;
      dispatch('updatePageConfigArray', { pageId, value });
      dispatch('updatePageConfigInSync', { pageId, flag: false });
    }
  },
  resetDataPageConfig({ state: statex, getters: gettersx, dispatch }, { pageId }) {
    if (statex.allPages[pageId] == null) return;
    const configArray = gettersx.configArray(pageId);
    configArray.forEach((c, idx) => {
      if (idx === 0) return;
      c.value = null;
    });
    dispatch('updatePageConfigArray', { pageId, value: configArray });
    dispatch('updatePageConfigInSync', { pageId, flag: false });
    dispatch('savePageMetaInDB', { pageId });
  },
  setPageConfigInSync({ dispatch }, { pageId, flag }) {
    dispatch('updatePageConfigInSync', { pageId, flag });
    dispatch('savePageMetaInDB', { pageId });
  },
  setPageConfigForAPI({ getters: gettersx, dispatch }, { pageId, forAPI }) {
    const tempDict = { forAPI };
    let config = cloneDeep(gettersx.configObject(pageId));
    config = {
      ...config,
      ...tempDict,
    };
    dispatch('updateConfig', { pageId, config });
    dispatch('savePageMetaInDB', { pageId });
  },
  updatePageConfigRow({ state: statex, dispatch }, { pageId, configObject }) {
    const { pageType } = statex.allPages[pageId];
    switch (pageType) {
      case 'data':
        dispatch('updateDataPageConfigRow', { pageId, configObject });
        return;
      case 'api':
        dispatch('updateApiPageConfigRow', { pageId, configObject });
        return;
      case 'block':
        dispatch('updateBlockPageConfigRow', { pageId, configObject });
        return;
      default:
        dispatch('updateDataPageConfigRow', { pageId, configObject });
    }
  },
  updateAPIData({ state: statex, getters: gettersx, dispatch }, { pageId, data, override }) {
    if (statex.allPages[pageId] == null) return;
    const config = gettersx.configObject(pageId);
    if (config == null) return;
    const { props } = config;
    if (props == null) return;
    if (props.length < 3) return;
    const currStatus = props[1].value;
    const incomingStatus = data.status;
    const incomingUrl = data.url;
    const currUrl = props[2].value;

    const newStatus = pageConfigFunctions.handleAPIStatus(currStatus, incomingStatus, override);
    props[1].value = newStatus;

    const newUrl = pageConfigFunctions.handleAPIUrl(newStatus, incomingUrl);
    props[2].value = newUrl;

    if (currStatus !== newStatus) {
      dispatch('updateApiPageConfigRow', { pageId, configObject: props[1] });
    }
    if (currUrl !== newUrl) {
      dispatch('updateApiPageConfigRow', { pageId, configObject: props[2] });
    }
  },
  async addDataFileNameToConfigProps({ getters: gettersx, dispatch, state: statex }, { pageId, fileName }) {
    if (statex.allPages[pageId] == null) return;
    // commit('SAVE_CURR_PAGE');
    if (helpers.isObjectNullOrEmpty(gettersx.configObject(pageId))) return;

    const { props } = gettersx.configObject(pageId);
    if (props.length !== 2) return;

    const configObject = props[1];
    configObject.value = fileName;
    dispatch('updatePageConfigRow', { pageId, configObject });
    dispatch('updateProperties', { pageId, properties: { title: fileName } });
    await dispatch('savePageName', { pageId, name: fileName });
  },
  setCommentChanged({ dispatch }, val) {
    dispatch('editor/setCommentChanged', val, { root: true });
  },
  updateAnnotation({ state: statex, dispatch }, { pageId, annotationId, value }) {
    dispatch('update', { pageId, keyPath: ['annotations', annotationId], newValue: value });
    // dispatch('addPageToVuex', { page, sync: true });
  },
  updateAnnotationIsResolved({ dispatch, state: statex }, { pageId, annotationId, value }) {
    let { annotations } = cloneDeep(statex.allPages[pageId]);
    if (annotations == null) {
      annotations = {};
    }
    annotations[annotationId].isResolved = value;
    dispatch('updateAnnotation', { pageId, annotationId, value: annotations[annotationId] });
    dispatch('setCommentChanged', true);
  },
  addAnnotation({ commit, dispatch }, { pageId, annotationId, value }) {
    dispatch('updateAnnotation', { pageId, annotationId, value });
    dispatch('setCommentChanged', true);
  },
  removeAnnotation({ state: statex, dispatch }, { pageId, annotationId }) {
    delete statex.allPages[pageId].annotations[annotationId];
    dispatch('setCommentChanged', true);
  },
  updateInlineAnnotationMarkers({ dispatch, state: statex }, { pageId, annotationId, from, to }) {
    let { annotations } = statex.allPages[pageId];
    if (annotations == null) {
      annotations = {};
    }
    annotations[annotationId].from = {
      ...annotations[annotationId].from,
      ...from,
    };
    annotations[annotationId].to = {
      ...annotations[annotationId].to,
      ...to,
    };
    // annotations[annotationId].text = text;
    dispatch('updateAnnotation', { pageId, annotationId, value: annotations[annotationId] });
    dispatch('setCommentChanged', true);
  },
  addComment({ commit, dispatch, state: statex }, { pageId, annotationId, comment }) {
    let { annotations } = statex.allPages[pageId];
    if (annotations == null) {
      annotations = {};
    }
    const newDict: any = {};
    let annotation = annotations[annotationId];
    newDict.comments = [...annotation.comments, comment];
    annotation = { ...annotation, ...newDict };
    dispatch('updateAnnotation', { pageId, annotationId, value: annotation });
    dispatch('setCommentChanged', true);
  },
  editComment({ commit, dispatch, state: statex }, { pageId, annotationId, index, value }) {
    let { annotations } = statex.allPages[pageId];
    if (annotations == null) {
      annotations = {};
    }
    annotations[annotationId].comments[index].message = value;
    dispatch('updateAnnotation', { pageId, annotationId, value: annotations[annotationId] });
    dispatch('setCommentChanged', true);
  },
  deleteComment({ commit, dispatch, state: statex }, { pageId, annotationId, index }) {
    let { annotations } = statex.allPages[pageId];
    if (annotations == null) {
      annotations = {};
    }
    annotations[annotationId].comments.splice(index, 1);
    dispatch('updateAnnotation', { pageId, annotationId, value: annotations[annotationId] });
    dispatch('setCommentChanged', true);
  },
  pushStickyMenu({ commit, state: statex }, menu) {
    // if (statex.stickyMenus.filter((m) => m.name === menu.name).length > 0) return;
    const value = [menu];
    commit('UPDATE_PROPERTY', { name: 'stickyMenus', value });
    window.localStorage.setItem('d_sticky_menus', statex.stickyMenus.map((x) => x.name));
  },
  popStickyMenu({ commit, state: statex }) {
    commit('UPDATE_PROPERTY', { name: 'stickyMenus', value: [] });
    window.localStorage.setItem('d_sticky_menus', statex.stickyMenus.map((x) => x.name));
  },
  setStickyMenus({ commit, state: statex }, menuNames) {
    let menuList = menuNames.map((x) => statex.stickyMenusKnowledge[x]);
    menuList = menuList.filter((x) => x != null);
    commit('UPDATE_PROPERTY', { name: 'stickyMenus', value: [...menuList] });
  },
  async schedulePage({ rootState }, { pageId, schedule }) {
    await pagesAPI.schedulePage(pageId, schedule, rootState.user.userData);
  },
  async deSchedulePage({ rootState }, { pageId }) {
    await pagesAPI.deSchedulePage(pageId, rootState.user.userData);
  },
  async getScheduledRuns({ }, { pageId }) {
    const runs = await pagesAPI.getScheduledRuns(pageId);
    runs.sort((a, b) => helpers.sortByKeyOrder(a, b, 'createdAt', false));
    return runs;
  },
  async getPageForScheduledRun({ commit, rootState }, { pageId, runId }) {
    const { page } = await pagesAPI.getPageForScheduledRunFromDB(pageId, runId, rootState.user.userData, 'advanced');
    if (helpers.isObjectNullOrEmpty(page)) return null;

    // console.log(JSON.stringify(page.contains));
    page.runId = runId;
    const { containsPages, ...corePage } = page;
    commit('ADD_PAGE_TO_RUNS', corePage);
    containsPages.forEach((childPage) => {
      childPage.runId = runId;
      commit('ADD_PAGE_TO_RUNS', childPage);
    });
    return page;
  },
};

export const mutations = {
  ADD_PAGE_TO_RUNS(statex, page) {
    // console.log(`adding run for run id ${page.runId} for page id ${page.pageId}`);
    let runNamespace = statex.allRuns[page.runId];
    if (runNamespace == null) {
      const runObject = {};
      runObject[page.runId] = {};
      statex.allRuns = {
        ...statex.allRuns,
        ...runObject,
      };
    }
    runNamespace = statex.allRuns[page.runId];
    const newPage = {};
    newPage[page.pageId] = {
      ...runNamespace[page.pageId],
      ...page,
    };
    statex.allRuns[page.runId] = {
      ...statex.allRuns[page.runId],
      ...newPage,
    };

    statex.allRuns = {
      ...statex.allRuns,
      ...statex.allRuns[page.runId],
    };
  },
  ADD_PAGE_TO_ALL_PAGES(statex, page) {
    const newPage = {};
    newPage[page.pageId] = {
      ...statex.allPages[page.pageId],
      ...page,
    };
    statex.allPages = {
      ...statex.allPages,
      ...newPage,
    };
  },
  REPLACE_PAGE(statex, page) {
    const newPage = {};
    newPage[page.pageId] = {
      ...page,
    };
    statex.allPages = {
      ...statex.allPages,
      ...newPage,
    };
  },
  REMOVE_PAGE(statex, pageId) {
    if (pageId in statex.allPages) {
      delete statex.allPages[pageId];
    }
  },
  UPDATE_PROPERTY(statex, { name, value }) {
    statex[name] = value;
  },
  UPDATE_NESTED_PROPERTY(statex, { name, value }) {
    statex[name] = {
      ...statex[name],
      ...value,
    };
  },
  UPDATE_PAGE_BY_KEYPATH(statex, { page, keyPath, value }) {
    if (value === undefined) {
      console.warn(`Update page by key path, value is undefined\nkeyPath = ${keyPath}`);
      return;
    }
    if (keyPath.length === 0) {
      console.warn('Error: keyPath length is 0');
    } else {
      try {
        let toUpdate = page;
        for (let i = 0; i < keyPath.length - 1; i += 1) {
          if (!toUpdate[keyPath[i]]) {
            toUpdate[keyPath[i]] = {};
          }
          toUpdate = toUpdate[keyPath[i]];
        }
        toUpdate[keyPath[keyPath.length - 1]] = value;
      } catch (e) {
        console.error(`${e}\nkeyPath = ${keyPath}`);
      }
    }
  },
};

export const namespaced = true;
