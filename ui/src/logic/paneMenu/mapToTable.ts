/* eslint-disable arrow-body-style */
/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-globals */
/* eslint-disable no-unused-vars */
/* eslint-disable no-useless-escape */
/* eslint-disable object-curly-newline */
/* eslint-disable max-len */
/* eslint-disable no-constant-condition */

export const getLogoForCompositeColumn = (api) => {
  if (api == null) return '/src/assets/icons/icon-table.svg';
  return `/src/assets/logos/${api}.svg`;
};

export const isComposite = (variable) => {
  if (variable == null) return false;
  return typeof variable === 'object';
};

export const getSubtitleForSchema = (result) => {
  if (Array.isArray(result)) {
    if (result.length === 0) return 'No result';
    if (result.length === 1) return 'List with 1 result';
    return `List with ${result.length} results`;
  }
  if (typeof result === 'object') {
    const numKeys = Object.keys(result).length;
    if (numKeys === 0) return 'Empty object';
    if (numKeys === 1) return 'Object with 1 key';
    return `Object with ${numKeys} keys`;
  }
  return '';
};

export const getReducedRepresentation = (res, keyPath = '') => {
  if (Array.isArray(res)) {
    if (res.length === 0) return 'No result';
    if (res.length === 1) return '1 result';
    return `${res.length} results`;
  }

  if (typeof res === 'object') {
    if (keyPath.length === 0) {
      const numKeys = Object.keys(res).length;
      if (numKeys === 0) return 'Empty object';
      if (numKeys === 1) return 'Object with 1 key';
      return `Object with ${numKeys} keys`;
    }
    const kAll = keyPath.split('.');
    let tempValue = res;
    for (let i = 0; i < kAll.length; i += 1) {
      tempValue = (tempValue ?? {})[kAll[i]];
    }
    return getReducedRepresentation(tempValue, '');
  }

  return res;
};

export const getRepresentativeData = (data, keys) => {
  data = [data].flat();
  // if (keys.length === 0) return data;
  const result: any[] = [];
  data.forEach((d) => {
    const tempResult: any = {};
    if (keys.length === 0) {
      tempResult.value = getReducedRepresentation(d);
    }
    keys.forEach((k) => {
      const kAll = k.split('.');
      let tempValue = d;
      for (let i = 0; i < kAll.length; i += 1) {
        tempValue = (tempValue ?? {})[kAll[i]];
      }
      tempResult[k] = tempValue;
    });
    result.push(tempResult);
  });
  return result;
};

export const getRepresentativeDataAsArrayOfArrays = (data, keys) => {
  data = [data].flat();
  // if (keys.length === 0) return data;
  const result: any[] = [];
  const columnNames: string[] = [];
  data.forEach((d, dIndex) => {
    if (keys.length === 0) {
      result.push([getReducedRepresentation(d)]);
      if (dIndex === 0) {
        columnNames.push('value'); // adding a column called value if keys are empty
      }
    }
    keys.forEach((k) => {
      const kAll = k.split('.');
      let tempValue = d;
      for (let i = 0; i < kAll.length; i += 1) {
        tempValue = (tempValue ?? {})[kAll[i]];
      }
      result.push([tempValue]);
      if (dIndex === 0) {
        columnNames.push(k);
      }
    });
  });
  return { result, columnNames };
};

export const getRepresentativeDataForAddNewColumn = (data) => {
  data = [data].flat();
  const result: any[] = [];
  data.forEach((d) => {
    result.push(getReducedRepresentation(d));
  });
  return result;
};

export const getDataArrayForTable = (data, keys) => {
  data = [data].flat();
  const result: string[][] = [];

  const headerRow = ['', ...(keys ?? [])];
  if (headerRow.length === 1) {
    headerRow.push('value');
  }

  result.push(headerRow);

  data.forEach((d, idx) => {
    const tempResult = [idx.toString()];
    if (keys.length === 0) {
      tempResult.push(getReducedRepresentation(d));
    }
    keys.forEach((k) => {
      const kAll = k.split('.');
      let tempValue = d;
      for (let i = 0; i < kAll.length; i += 1) {
        tempValue = (tempValue ?? {})[kAll[i]];
      }
      tempResult.push(tempValue.toString());
    });
    result.push(tempResult);
  });
  return result;
};

export const getDataArrayForTableForArrayOfArrays = (data, columnNames) => {
  const result: string[][] = [];

  const headerRow = ['', ...columnNames];
  result.push(headerRow);

  data.forEach((d, idx) => {
    const tempResult = [idx.toString()];
    columnNames.forEach((k, kIndex) => {
      const tempValue = d[kIndex];
      tempResult.push(tempValue?.toString());
    });
    result.push(tempResult);
  });
  return result;
};

export const isNumber = (str) => !isNaN(str) && !isNaN(parseFloat(str));

export const isString = (str) => typeof str === 'string' || str instanceof String;

export const getHeaderTypesForTable = (dataArray) => {
  const types = new Array(dataArray[0].length).fill('String');
  if (dataArray.length === 1) return types;
  dataArray[1].forEach((x, idx) => {
    if (isNumber(x)) {
      types[idx] = 'int64';
    }
  });
  return types;
};

export const doesKeyPathStartWithNumber = (keyPath) => {
  if (!Array.isArray(keyPath)) return false;
  if (keyPath.length === 0) return false;
  return isNumber(keyPath[0]);
};

export const getTableCount = (context) => {
  const page = context.pageObject(context.currPageId);
  const blocks = page?.properties?.contains ?? [];
  const isTable = (blockId) => context.pageObject(blockId)?.pageSubtype === 'table';
  return blocks.filter((blockId) => isTable(blockId)).length;
};

export const getDFName = (context, variable) => {
  const tableNames = context.tablesInPage.map((t) => t.name);
  let count = 1;
  let bestGuess = `table${getTableCount(context) + count}`;
  while (tableNames.includes(bestGuess)) {
    count += 1;
    bestGuess = `table${getTableCount(context) + count}`;
  }
  return bestGuess;
};

export const constructSourceConfig = (vProps, { ...other }) => {
  const result = {
    source: 'query',
    sourceId: vProps.displayId,
    sourceConfig: {
      api: vProps.backButtonId,
      keys: vProps.keys ?? [],
      allRows: vProps.allRows,
      ...other,
    },
    keys: vProps.keys ?? [],
  };
  return result;
};

export const constructSourceConfigFromSchema = (vProps, { ...other }) => {
  const result = {
    source: vProps.source,
    sourceId: vProps.sourceId,
    sourceConfig: {
      ...vProps.sourceConfig,
      ...other,
    },
    keys: vProps.keys ?? [],
  };
  return result;
};

export const deepStringify = (result) => {
  return result.map((r) => (r.map((rin) => {
    if (rin == null) return '';
    if (rin === true) return 'True';
    if (rin === false) return 'False';
    return rin?.toString();
  })));
};

export const constructCodeToBeSentToJupyterDuringTableCreation = (dataRaw, dfName, batchSize = 50) => {
  const numRows = dataRaw.length;
  let rowsProcessed = 0;
  let fullCode = '';
  while (rowsProcessed < numRows) {
    const data = JSON.stringify(dataRaw.slice(rowsProcessed, rowsProcessed + batchSize));
    let code;
    if (rowsProcessed === 0) {
      code = `import pandas as pd\nimport json5\n${dfName} = pd.DataFrame(json5.loads(\'${data}\'))`;
    } else {
      code = `_dfo = pd.DataFrame(json5.loads(\'${data}\'))\n${dfName} = pd.concat([${dfName}, _dfo]).reset_index(drop = True)`;
    }
    if (fullCode === '') {
      fullCode = code;
    } else {
      fullCode = `${fullCode}\n${code}`;
    }
    rowsProcessed += batchSize;
  }
  return fullCode;
};

export const constructCodeToBeSentToJupyterDuringTableCreationWithArrays = (dataRaw, dfName, columnNames, batchSize = 50) => {
  const numRows = dataRaw.length;
  let rowsProcessed = 0;
  let fullCode = '';
  while (rowsProcessed < numRows) {
    const data = JSON.stringify(deepStringify(dataRaw.slice(rowsProcessed, rowsProcessed + batchSize)));
    let code;
    if (rowsProcessed === 0) {
      code = `import pandas as pd\nimport json5\n${dfName} = pd.DataFrame(${data}, columns = ${JSON.stringify(columnNames)})`;
    } else {
      code = `_dfo = pd.DataFrame(${data}, columns = ${JSON.stringify(columnNames)})\n${dfName} = pd.concat([${dfName}, _dfo]).reset_index(drop = True)`;
    }
    if (fullCode === '') {
      fullCode = code;
    } else {
      fullCode = `${fullCode}\n${code}`;
    }
    rowsProcessed += batchSize;
  }
  return fullCode;
};

export const sendTableCodeToJupyter = (context, dataRaw, dfName, batchSize = 50) => {
  const numRows = dataRaw.length;
  let rowsProcessed = 0;
  while (rowsProcessed < numRows) {
    const data = JSON.stringify(dataRaw.slice(rowsProcessed, rowsProcessed + batchSize));
    let code;
    if (rowsProcessed === 0) {
      code = `import pandas as pd\nimport json5\n${dfName} = pd.DataFrame(json5.loads(\'${data}\'))`;
    } else {
      code = `_dfo = pd.DataFrame(json5.loads(\'${data}\'))\n${dfName} = pd.concat([${dfName}, _dfo]).reset_index(drop = True)`;
    }
    context.emitter.emit('run-code-for-dolphyn-process-result', {
      pageId: context.currPageId,
      code,
      type: 'newTableFromSchema_dataframe',
      id: 'NA',
    });
    rowsProcessed += batchSize;
  }
};

export const sendTableCodeToJupyterWithArrays = (context, dataRaw, dfName, columnNames, batchSize = 50) => {
  const numRows = dataRaw.length;
  let rowsProcessed = 0;
  while (rowsProcessed < numRows) {
    const data = JSON.stringify(deepStringify(dataRaw.slice(rowsProcessed, rowsProcessed + batchSize)));
    let code;
    if (rowsProcessed === 0) {
      code = `import pandas as pd\nimport json5\n${dfName} = pd.DataFrame(${data}, columns = ${JSON.stringify(columnNames)})`;
    } else {
      code = `_dfo = pd.DataFrame(${data}, columns = ${JSON.stringify(columnNames)})\n${dfName} = pd.concat([${dfName}, _dfo]).reset_index(drop = True)`;
    }
    context.emitter.emit('run-code-for-dolphyn-process-result', {
      pageId: context.currPageId,
      code,
      type: 'newTableFromSchema_dataframe',
      id: 'NA',
    });
    rowsProcessed += batchSize;
  }
};

export const addNewTable = async (context, { result, underlyingObject, columnNames, vProps, query, hasCompositeColumns = false }) => {
  const lastBlockId = (context.pageObject(context.currPageId)?.properties?.contains ?? []).slice(-1)[0];
  if (lastBlockId == null) return;

  const dfName = getDFName(context, null);

  // const code = `import pandas as pd\nimport json5\n${dfName} = pd.DataFrame(json5.loads(\'${data}\'))`;
  const code = constructCodeToBeSentToJupyterDuringTableCreationWithArrays(result, dfName, columnNames);

  const composite: any = {};

  if (hasCompositeColumns) {
    // this statement basically wraps the object if it is not an array
    const objectToUse = [underlyingObject].flat();
    composite.index = 1;
    composite.data = objectToUse;
    composite.icon = vProps.sourceConfig?.icon ?? getLogoForCompositeColumn(vProps.sourceConfig?.api);
    composite.keys = vProps.keys ?? [];
  }

  const dataArray = getDataArrayForTableForArrayOfArrays(result, columnNames);

  context.emitter.emit('add-full-table', {
    idAbove: lastBlockId,
    composite,
    query,
    dfName,
    totalRows: dataArray.length - 1,
    headerType: getHeaderTypesForTable(dataArray),
    dataArray,
    codeForTable: code,
    codeForTableOperations: '',
  });
  sendTableCodeToJupyterWithArrays(context, result, dfName, columnNames);
};

export const updateTableWithNewData = async (context, { tableId, result, underlyingObject, columnNames, vProps, hasCompositeColumns = false }) => {
  // console.log(`updating ${tableId}`);
  // console.log(result);
  // console.log(columnNames);
  // console.log(vProps);

  const dfName = context.dfName(tableId);
  const code = constructCodeToBeSentToJupyterDuringTableCreationWithArrays(result, dfName, columnNames);

  const composite: any = {};

  const query = {
    source: vProps.source,
    sourceId: vProps.sourceId,
    sourceConfig: vProps.sourceConfig,
  };

  // const dataArray = getDataArrayForTableForArrayOfArrays(result, columnNames);
  if (hasCompositeColumns) {
    const objectToUse = [underlyingObject].flat();
    composite.index = 1;
    composite.data = objectToUse;
    composite.icon = vProps.sourceConfig?.icon ?? getLogoForCompositeColumn(vProps.sourceConfig?.api);
    composite.keys = vProps.keys ?? [];
  }

  context.emitter.emit('update-table-with-new-data', {
    composite,
    query,
    codeForTable: code,
    codeForTableOperations: '',
    tableId,
    totalRows: result.length,
    hasCompositeColumns,
  });

  sendTableCodeToJupyterWithArrays(context, result, dfName, columnNames);
};

export const updateTableWithNewDataMinimal = async (context, { dfName, tableId, result, underlyingObject = {}, columnNames, vProps, hasCompositeColumns = false }) => {
  // console.log(`updating ${tableId}`);
  // console.log(result);
  // console.log(columnNames);
  // console.log(vProps);

  const code = constructCodeToBeSentToJupyterDuringTableCreationWithArrays(result, dfName, columnNames);

  const composite: any = {};

  const query = {
    source: vProps.source,
    sourceId: vProps.sourceId,
    sourceConfig: vProps.sourceConfig,
  };

  // const dataArray = getDataArrayForTableForArrayOfArrays(result, columnNames);
  if (hasCompositeColumns) {
    const objectToUse = [underlyingObject].flat();
    composite.index = 1;
    composite.data = objectToUse;
    composite.icon = vProps.sourceConfig?.icon ?? getLogoForCompositeColumn(vProps.sourceConfig?.api);
    composite.keys = vProps.keys ?? [];
  }

  context.emitter.emit('update-table-with-new-data', {
    composite,
    query,
    codeForTable: code,
    codeForTableOperations: '',
    tableId,
    totalRows: result.length,
    hasCompositeColumns,
  });

  sendTableCodeToJupyterWithArrays(context, result, dfName, columnNames);
};
