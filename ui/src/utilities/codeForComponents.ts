/* eslint-disable no-unused-vars */
/* eslint-disable max-len */

import * as modelFunctions from '@/helpers/modelFunctions';
import * as constants from './constants';
import * as datasources from './datasources';
import * as blocks from './blocks';

export const getCodeForTable = (pageObject) => {
  const code = pageObject?.properties?.outputs?.tableInfo?.fullCode ?? '';
  if (code === '') {
    const codeForTable = pageObject?.properties?.outputs?.tableInfo?.codeForTable ?? '';
    return codeForTable.split('\n').slice(0, -1).join('\n');
  }
  return code;
};

export const getCodeForComponent = (id, pageObject, rootGetters) => {
  const { pageType, pageSubtype } = pageObject;
  const isOutput = pageType === 'output';
  const isTable = pageSubtype === 'table' && isOutput;
  const isChart = pageSubtype === 'chart' && isOutput;
  const isData = pageType === 'data';
  const isEmbed = pageType === 'embed';
  const isAPI = pageType === 'api';
  const isModel = pageType === 'model';
  const isModelEmbed = pageSubtype === 'model' && isEmbed;
  const isStatsBlock = pageSubtype === 'statsBlock';
  const isSQL = pageSubtype === 'sql';
  const isJSON = pageSubtype === 'json';
  const isRichText = pageSubtype === 'md';
  const isInput = pageSubtype === 'inputParameter';

  if (isTable) return getCodeForTable(pageObject);

  if (isChart) return pageObject?.properties?.outputs?.codeForChart ?? '';

  if (isSQL) return pageObject?.properties?.outputs?.sql?.codeForSQL ?? '';

  if (isJSON) return pageObject?.properties?.outputs?.json?.codeForJSON ?? '';

  if (isRichText || isModel) return '';

  if (isData) return ''; // this is empty because we dont want to run anything for data components - we only run code for SQL, JSON etc
  // specific instantiation of a data page - not the page declaration itself

  if (isStatsBlock) return pageObject?.properties?.outputs?.statsBlock?.codeForStatsBlock ?? '';

  if (isModelEmbed) {
    const sourceName = pageObject.properties.outputs.model.sourceName ?? '';
    const serializerName = pageObject.properties.outputs.model.serializerName ?? '';
    const type = modelFunctions.getModelFileTypeFromFullName(serializerName);
    return modelFunctions.constructCodeForModel({ type, name: serializerName, variable: sourceName });
  }

  if (isInput) return pageObject?.properties?.outputs?.inputParameter?.fullCode ?? '';

  return '';
};

export const dummy = null;
