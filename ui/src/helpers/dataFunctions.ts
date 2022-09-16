/* eslint-disable max-len */
/* eslint-disable no-param-reassign */

import { cloneDeep } from 'lodash';
import * as constants from '@/utilities/constants';
import * as datasources from '@/utilities/datasources';

export const constructCodeForFileUploadData = (name, hasHeaders = true) => {
  if (name === '') return '';
  let dfName = name.slice(0, -4);
  if (name.includes(' ')) {
    dfName = dfName.replace(' ', '_');
  }
  // replace all non alpha numeric characters with _
  dfName = dfName.replace(/[\W]+/g, '_');
  // if (hasHeaders) return `import pandas as pd\ndf_${dfName} = pd.read_csv('./${name}', sep = None, engine = 'python')\ndf_${dfName}.iloc[0:100, :]`;
  // return `import pandas as pd\ndf_${dfName} = pd.read_csv('./${name}', header = None, sep = None, engine = 'python')\ndf_${dfName}.iloc[0:100, :]`;
  if (hasHeaders) return `import pandas as pd\ndf_${dfName} = pd.read_csv('./${name}', sep = None, engine = 'python')\ndf_${dfName}`;
  return `import pandas as pd\ndf_${dfName} = pd.read_csv('./${name}', header = None, sep = None, engine = 'python')\ndf_${dfName}`;
};

export const getDataConfig = (dataType) => {
  const dataTypeList = constants.DATA_CONFIG_OPTIONS.map((x) => x.name);
  const idx = dataTypeList.indexOf(dataType);
  const result = cloneDeep(constants.DATA_CONFIG_DEFAULT);
  if (idx === -1) return result;
  result[0].value = [cloneDeep(constants.DATA_CONFIG_OPTIONS[idx])];
  return result;
};

export const getConfigForDataType = (dataType) => {
  const configArray1 = getDataConfig(dataType);
  const configArray2 = cloneDeep(datasources.getConfigProps(dataType));
  const configArray = [...configArray1, ...configArray2];
  return configArray;
};

export const getConfigForDataTypeWithName = (dataType, name) => {
  const configArray1 = getDataConfig(dataType);
  const configArray2 = cloneDeep(datasources.getConfigProps(dataType));
  configArray2[0].value = name;
  const configArray = [...configArray1, ...configArray2];
  return configArray;
};
