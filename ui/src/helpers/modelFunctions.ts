import * as helpers from './commonFunctions';

export const getModelFileName = (name, type) => {
  const nameToUse = name.split('.')[0];
  let fileExtension;
  switch (type) {
    case 'tensorflow':
      fileExtension = '.h5';
      break;
    case 'pytorch':
      fileExtension = '.pt';
      break;
    case 'sklearn':
      fileExtension = '.joblib';
      break;
    case 'prophet':
      fileExtension = '.json';
      break;
    case 'xgboost':
      fileExtension = '.model';
      break;
    default:
      fileExtension = '.joblib';
  }
  const fileNameCore = helpers.urlify(nameToUse);
  const fileName = `${fileNameCore}${fileExtension}`;
  return fileName;
};

export const getModelFileTypeFromFullName = (name) => {
  const ext = name.split('.').slice(-1)[0];
  if (ext === 'h5') return 'tensorflow';
  if (ext === 'pt') return 'pt';
  if (ext === 'joblib') return 'sklearn';
  if (ext === 'json') return 'prophet';
  if (ext === 'model') return 'xgboost';
  return 'sklearn';
};

export const constructCodeForModel = ({ type, name, variable }) => {
  const createDir = '!mkdir -p models';
  const fileName = getModelFileName(name, type);
  const filePath = `./models/${fileName}`;
  let command;
  switch (type) {
    case 'tensorflow':
      command = `${variable}.save('${filePath}') `;
      break;
    case 'pytorch':
      command = `import torch\ntorch.save(${variable}, '${filePath}')`;
      break;
    case 'sklearn':
      command = `import joblib\njoblib.dump(${variable}, '${filePath}')`;
      break;
    case 'xgboost':
      command = `import xgboost as xgb\n${variable}.save_model('${filePath}')`;
      break;
    case 'prophet':
      command = `import json
from prophet.serialize import model_to_json
with open('${filePath}', 'w') as fout:
  json.dump(model_to_json(${variable}), fout)`;
      break;
    default:
      command = `import joblib\njoblib.dump(${variable}, '${filePath}')`;
  }
  return `${createDir}\n${command}`;
};
