/* eslint-disable prefer-destructuring */
/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-globals */
/* eslint-disable max-len */
/* eslint-disable no-useless-escape */
/* eslint-disable no-control-regex */
/* eslint-disable no-undef */
/* eslint-disable no-restricted-syntax */
/* eslint-disable guard-for-in */
/* eslint-disable prefer-spread */
/* eslint-disable arrow-body-style */
/* eslint-disable no-promise-executor-return */
/* eslint-disable func-names */

import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import * as constants from '@/utilities/constants';
import * as logger from '@/utilities/logger';

export const guid = (): string => uuidv4().replace(/-/g, '');

export const sleep = async (ms) => {
  await new Promise((resolve) => setTimeout(resolve, ms));
};

export const generateID = (sourceArray) => {
  let tempId = guid();
  while (sourceArray.includes(tempId)) {
    tempId = guid();
  }
  return tempId;
};

export const isObjectNullOrEmpty = (o) => o == null || (Object.keys(o).length === 0
  && o.constructor === Object);

export const isObjectEmpty = (o) => Object.keys(o).length === 0 && o.constructor === Object;

export const getRange = (start, end) => {
  const result: number[] = [];
  for (let i = start; i <= end; i += 1) {
    result.push(i);
  }
  return result;
};

export const getRandomInt = (min, max) => {
  min = Math.ceil(min);
  max = Math.floor(max);
  // The maximum is exclusive and the minimum is inclusive
  return Math.floor(Math.random() * (max - min) + min);
};

export const getKeyByValue = (object, value) => Object.keys(object).find((key) => object[key] === value);

export const isEmail = (email) => (/^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/i.test(email));

export const urlify = (value) => {
  if (value == null) return '';
  return value.replace(/[\W]+/g, '_');
};

export const readableDate = (dt) => {
  let result;
  if (dt == null) {
    dt = new Date().getTime();
  }
  if (moment().diff(dt, 'days') < 6) {
    result = moment(dt).calendar();
  } else {
    result = moment(dt).format('lll');
  }
  if (result == null || result === 'Invalid date') {
    result = readableDate(new Date().getTime());
  }
  return result;
};

export const readableDateOnly = (dt) => {
  let result;
  if (dt == null) {
    dt = new Date().getTime();
  }
  if (moment().diff(dt, 'days') < 6) {
    result = (moment(dt).calendar().split(' at'))[0];
  } else {
    result = moment(dt).format('LL');
  }
  if (result == null || result === 'Invalid date') {
    result = readableDate(new Date().getTime());
  }
  return result;
};

// ***********************************************
// ICONS
export const getIconForSubType = (t) => {
  switch (t) {
    case 'file':
      return constants.VITE_FILE_ICON_SIDEBAR;
    case 'block':
      return constants.VITE_BLOCK_ICON_SIDEBAR;
    case 'data':
      return constants.VITE_DATA_ICON_SIDEBAR;
    case 'model':
      return constants.VITE_MODEL_ICON_SIDEBAR;
    case 'api':
      return constants.VITE_API_ICON_SIDEBAR;
    default:
      return constants.VITE_FILE_ICON_SIDEBAR;
  }
};

const iconForDataSubtype = (s) => {
  switch (s) {
    case constants.DATA_CONFIG_POSTGRES:
      return 'icon-ds-postgres';
    case constants.DATA_CONFIG_S3:
      return 'icon-ds-s3';
    case constants.DATA_CONFIG_MONGODB:
      return 'icon-ds-mongo';
    case constants.DATA_CONFIG_BIGQUERY:
      return 'icon-ds-bigquery';
    case constants.DATA_CONFIG_SNOWFLAKE:
      return 'icon-ds-snowflake';
    case constants.DATA_CONFIG_GCS:
      return 'icon-ds-gcs';
    case constants.DATA_CONFIG_REDIS:
      return 'icon-ds-redis';
    case constants.DATA_CONFIG_DYNAMODB:
      return 'icon-ds-dynamo';
    case constants.DATA_CONFIG_FILE_UPLOAD:
      return 'icon-ds-upload';
    default:
      return constants.VITE_DATA_ICON_LIST;
  }
};

export const getIconForTypeAndSubType = (t, st) => {
  switch (t) {
    case 'app':
      return constants.VITE_FILE_ICON_LIST;
    case 'data':
      return iconForDataSubtype(st);
    case 'listpage':
      return getIconForSubType(st);
    default:
      return constants.VITE_FILE_ICON_LIST;
  }
};

// ***********************************************
// FILE MANIP
export const download = (filename, text, type = 'file') => {
  let preText = 'data:text/plain;charset=utf-8';
  if (type === 'csv') {
    preText = 'data:text/csv;charset=utf-8';
  }
  const element = document.createElement('a');
  element.setAttribute('href', `${preText},${encodeURIComponent(text)}`);
  element.setAttribute('download', filename);
  element.style.display = 'none';
  // document.body.appendChild(element);
  element.click();
  // document.body.removeChild(element);
};

// IMAGE DOWNLOAD
export const downloadImage = (filename, image) => {
  const element = document.createElement('a');
  element.setAttribute('href', `${image}`);
  element.setAttribute('download', filename);
  element.style.display = 'none';
  element.click();
};

export const parseCode = (code) => {
  const beforeStatement = 'def before_predict(inputs):';
  const predictStatement = 'def predict(model, inputs):';
  const afterStatement = 'def after_predict(predictions):';
  const codeLines = code.split('\n');
  const beforeIndex = codeLines.indexOf(
    codeLines.filter((x) => x.indexOf(beforeStatement) > -1)[0],
  );
  const predictIndex = codeLines.indexOf(
    codeLines.filter((x) => x.indexOf(predictStatement) > -1)[0],
  );
  const afterIndex = codeLines.indexOf(
    codeLines.filter((x) => x.indexOf(afterStatement) > -1)[0],
  );
  if (beforeIndex <= 0 || predictIndex <= 0 || afterIndex <= 0) {
    return null;
  }
  if (beforeIndex === predictIndex || beforeIndex === afterIndex
  || predictIndex === afterIndex) {
    return null;
  }
  const indexArray = [
    {
      key: 'beforeIndex',
      value: beforeIndex,
    },
    {
      key: 'predictIndex',
      value: predictIndex,
    },
    {
      key: 'afterIndex',
      value: afterIndex,
    },
  ];
  indexArray.sort((obj1, obj2) => obj1.value - obj2.value);
  const importCode = codeLines.slice(0, indexArray[0].value).join('\n');
  let beforeCode;
  let predictCode;
  let afterCode;
  const secondCode = codeLines.slice(indexArray[0].value, indexArray[1].value).join('\n');
  const thirdCode = codeLines.slice(indexArray[1].value, indexArray[2].value).join('\n');
  const fourthCode = codeLines.slice(indexArray[2].value).join('\n');

  if (indexArray[0].key === 'beforeIndex') {
    beforeCode = secondCode;
  } else if (indexArray[1].key === 'beforeIndex') {
    beforeCode = thirdCode;
  } else {
    beforeCode = fourthCode;
  }
  if (indexArray[0].key === 'predictIndex') {
    predictCode = secondCode;
  } else if (indexArray[1].key === 'predictIndex') {
    predictCode = thirdCode;
  } else {
    predictCode = fourthCode;
  }
  if (indexArray[0].key === 'afterIndex') {
    afterCode = secondCode;
  } else if (indexArray[1].key === 'afterIndex') {
    afterCode = thirdCode;
  } else {
    afterCode = fourthCode;
  }
  return {
    imp: importCode,
    pre: beforeCode,
    predict: predictCode,
    post: afterCode,
  };
};

// ***********************************************
// KEY MANIP
export const upperAlphaList = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
export const numericalList = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
export const lowerAlphaList = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];

export const isNumeric = (event) => numericalList.includes(event.key);

export const isLowerAlpha = (event) => lowerAlphaList.includes(event.key);

export const isUpperAlpha = (event) => upperAlphaList.includes(event.key);

export const isPeriod = (event) => event.code === 'Period' || event.code === '.';

export const isUnderscore = (event) => event.key === '_';

export const isSingleQuote = (event) => event.code === 'Quote';

export const isBackspace = (event) => event.code === 'Backspace';

export const isTab = (event) => event.code === 'Tab';

export const isSpace = (event) => event.code === 'Space';

export const isEscape = (event) => event.code === 'Escape';

export const isLeftSquareBracket = (event) => event.key === '[';

export const isRightSquareBracket = (event) => event.key === ']';

export const isSquareBracket = (event) => isLeftSquareBracket(event) || isRightSquareBracket(event);
// curlyBrackets seems to have the same code as squateBrackets

export const isLeftRoundBracket = (event) => event.key === '(';

export const isRightRoundBracket = (event) => event.key === ')';

export const isRoundBracket = (event) => isLeftRoundBracket(event) || isRightRoundBracket(event);

export const isBracket = (event) => isSquareBracket(event) || isRoundBracket(event);

export const isAlphaNumeric = (event) => isNumeric(event) || isLowerAlpha(event)
|| isUpperAlpha(event) || isPeriod(event) || isUnderscore(event);

export const isAlphaNumericSoft = (event) => isAlphaNumeric(event) || isSingleQuote(event) || isBracket(event) || isBackspace(event) || isSpace(event);

// using code to detect Shift - not event
export const isShift = (code) => code === 'ShiftRight' || code === 'ShiftLeft';

export const isWhiteSpace = (ch) => /\s/.test(ch);

export const isWordString = (str) => {
  const regex = /^\w+$/;
  return regex.test(str.trim());
};
// ***********************************************
// SORTING
export const getEditDistance = (a, b) => {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const matrix: number[][] = [];

  // increment along the first column of each row
  for (let i = 0; i <= b.length; i += 1) {
    matrix[i] = [i];
  }

  // increment each column in the first row
  for (let j = 0; j <= a.length; j += 1) {
    matrix[0][j] = j;
  }

  // Fill in the rest of the matrix
  for (let i = 1; i <= b.length; i += 1) {
    for (let j = 1; j <= a.length; j += 1) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          Math.min(
            matrix[i][j - 1] + 1, // insertion
            matrix[i - 1][j] + 1, // deletion
          ),
        );
      }
    }
  }

  return matrix[b.length][a.length];
};

export const sortByL2Distance = (a, b) => {
  if (a.l2d < b.l2d) {
    return -1;
  }
  if (a.l2d > b.l2d) {
    return 1;
  }
  if (a.name < b.name) {
    return -1;
  }
  if (a.name > b.name) {
    return 1;
  }
  return 0;
};

export const sortByKey = (array, key) => array.sort(
  (a, b) => {
    const x = a[key];
    const y = b[key];
    if (x < y) {
      return -1;
    }
    if (x > y) {
      return 1;
    }
    return 0;
  },
);

export const sortByKeyOrder = (a, b, key, ascend = true) => {
  if (ascend) {
    return a[key] - b[key];
  }
  return b[key] - a[key];
};

export const sortByKeyOrderRecursive = (a, b, keyList, keyOrder) => {
  if (keyList.length > 0) {
    let val = sortByKeyOrder(a, b, keyList[0], keyOrder[0]);
    if (val === 0) {
      val = sortByKeyOrderRecursive(a, b, keyList.slice(1), keyOrder.slice(1));
    }
    return val;
  }
  return 0;
};

export const getIndicesOf = (searchStr, str, caseSensitive = true) => {
  const searchStrLen = searchStr.length;
  if (searchStrLen === 0) {
    return [];
  }
  let startIndex = 0;
  let index;
  const indices: number[] = [];
  if (!caseSensitive) {
    str = str.toLowerCase();
    searchStr = searchStr.toLowerCase();
  }
  index = str.indexOf(searchStr, startIndex);
  while (index > -1) {
    indices.push(index);
    startIndex = index + searchStrLen;
    index = str.indexOf(searchStr, startIndex);
  }
  return indices;
};

export const getOnlyCodeLines = (codeLines) => {
  const onlyCodeLines: string[] = [];
  codeLines.forEach((x) => {
    const xt = x.trim();
    if (xt === '' || xt.startsWith('#') || xt.startsWith('\'\'\'')) return;
    onlyCodeLines.push(x.split('#')[0]);
  });
  return onlyCodeLines;
};

export const countOccurrences = (arr, val) => arr.reduce((a, v) => (v === val ? a + 1 : a), 0);

export const sortByTimestampKey = (a, b, key) => {
  const first = (a.timestamps[key] ?? a.timestamps.updatedAt);
  const second = (b.timestamps[key] ?? b.timestamps.updatedAt);

  // special logic - if their readable dates are the same, claim the timestamps are equal - this way we can sort on some other key
  if (readableDate(first) === readableDate(second)) return 0;

  if (first < second) return 1;
  if (first > second) return -1;
  return 0;
};

export const sortByUpdatedAtOld = (a, b) => {
  let val = sortByTimestampKey(a, b, 'updatedAt');
  if (val === 0) {
    val = sortByTimestampKey(a, b, 'createdAt');
  }
  return val;
};

export const getEffectiveEditedTimestamp = (timestamps) => {
  if (timestamps == null) return null;
  const timestampList = [timestamps.outputsUpdatedAt ?? 0, timestamps.configUpdatedAt ?? 0, timestamps.codeUpdatedAt ?? 0];
  const result = Math.max(...timestampList);
  if (result === 0) return timestamps.createdAt;
  return result;
};

export const sortByUpdatedAt = (a, b) => {
  let first = getEffectiveEditedTimestamp(a.timestamps);
  let second = getEffectiveEditedTimestamp(b.timestamps);
  // special logic - if their readable dates are the same, sort by createdAt instead
  if (readableDate(first) === readableDate(second)) {
    first = a.timestamps.createdAt;
    second = b.timestamps.createdAt;
  }

  if (first < second) return 1;
  if (first > second) return -1;
  return 0;
};

export const sortByName = (a, b) => {
  if (a.properties?.title < b.properties?.title) {
    return -1;
  }
  if (a.properties?.title > b.properties?.title) {
    return 1;
  }
  return 0;
};

export const sortByTimestamp = (a, b) => {
  if (a.timestamp < b.timestamp) return 1;
  if (a.timestamp > b.timestamp) return -1;
  return 0;
};

export const updateTimestampsInObject = (timestamps) => {
  timestamps.createdAt *= 1000;
  timestamps.updatedAt *= 1000;
  if (timestamps.metaDataUpdatedAt != null) {
    timestamps.metaDataUpdatedAt *= 1000;
  }
  if (timestamps.outputsUpdatedAt != null) {
    timestamps.outputsUpdatedAt *= 1000;
  }
  if (timestamps.configUpdatedAt != null) {
    timestamps.configUpdatedAt *= 1000;
  }
  if (timestamps.codeUpdatedAt != null) {
    timestamps.codeUpdatedAt *= 1000;
  }
  if (timestamps.annotationsUpdatedAt != null) {
    timestamps.annotationsUpdatedAt *= 1000;
  }
  if (timestamps.publishedAt != null) {
    timestamps.publishedAt *= 1000;
  }
  if (timestamps.kernelUpdatedAt != null) {
    timestamps.kernelUpdatedAt *= 1000;
  }
  return timestamps;
};

// ***********************************************
// CURSOR POS
export const cursorRect = (cursorCoords, pageCoords) => {
  const editorPadding = 47;
  const lineNumberWidth = 63;
  const lineHeight = 23;
  let tooCloseToBottom = false;

  if (window.innerHeight - pageCoords.top < (0.4 * window.innerHeight)) {
    tooCloseToBottom = true;
  }

  return {
    top: cursorCoords.top,
    left: cursorCoords.left + editorPadding + lineNumberWidth,
    height: lineHeight,
    width: 1,
    tooCloseToBottom,
  };
};

export const cursorRectInWindow = (windowCoords) => {
  const lineHeight = 24;
  let tooCloseToBottom = false;
  if (window.innerHeight - windowCoords.top < (0.4 * window.innerHeight)) {
    tooCloseToBottom = true;
  }

  return {
    top: windowCoords.top,
    left: windowCoords.left,
    height: lineHeight,
    width: 0,
    tooCloseToBottom,
  };
};

export const indexOfAll = (array, value) => {
  const arrayMapped = array.map((e, i) => {
    if (e === value) return i;
    return '';
  });
  return arrayMapped.filter((k) => k !== '');
};

export const readableDateOld = (dt) => {
  if (moment().diff(dt, 'days') < 6) {
    return moment(dt).calendar();
  }
  return moment(dt).format('lll');
};

// ***************
export const isTextTypeInPageMeta = (type) => (type === constants.PROPERTY_TYPE_TEXT
  || type === constants.PROPERTY_TYPE_URL
  || type === constants.PROPERTY_TYPE_NUMBER);

export const isTagTypeInPageMeta = (type) => (type === constants.PROPERTY_TYPE_SELECT
  || type === constants.PROPERTY_TYPE_MULTI_SELECT);

// ********
export const setEndOfContenteditable = (contentEditableElement) => {
  let range;
  let selection;
  if (document.createRange) {
    range = document.createRange();
    range.selectNodeContents(contentEditableElement);
    range.collapse(false);
    selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  } else if (document.selection) {
    range = document.body.createTextRange();
    range.moveToElementText(contentEditableElement);
    range.collapse(false);
    range.select();
  }
};

export const placeCaretAtEnd = (el) => {
  el.focus();
  if (typeof window.getSelection !== 'undefined' && typeof document.createRange !== 'undefined') {
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  } else if (typeof document.body.createTextRange !== 'undefined') {
    const textRange = document.body.createTextRange();
    textRange.moveToElementText(el);
    textRange.collapse(false);
    textRange.select();
  }
};

// compare versions
export const cmpVersions = (a, b) => {
  const partsA = a.split('.');
  const partsB = b.split('.');
  const nbParts = Math.max(partsA.length, partsB.length);

  for (let i = 0; i < nbParts; i += 1) {
    if (partsA[i] === undefined) {
      partsA[i] = '0';
    }
    if (partsB[i] === undefined) {
      partsB[i] = '0';
    }

    // edit: added this part
    // - fixes the important case "1.2 / 1.10"
    // - but breaks the not-so-important case "1.02 / 1.1"
    const intA = parseInt(partsA[i], 10);
    const intB = parseInt(partsB[i], 10);
    if (!isNaN(intA) && !isNaN(intB)) {
      if (intA > intB) {
        return 1;
      }
      if (intA < intB) {
        return -1;
      }
    }

    const compare = partsA[i].localeCompare(partsB[i]);
    if (compare !== 0) {
      return compare;
    }
  }

  return 0;
};

export const modifyDuplicateName = (name, fudge) => `${name}_${fudge}`;

export const checkIfDuplicateName = (proposedName, existingNames) => existingNames.includes(proposedName);

export const getNewNameIfDuplicate = (proposedName, existingNames) => {
  let isDup = checkIfDuplicateName(proposedName, existingNames);
  let fudge = 1;
  while (isDup) {
    proposedName = modifyDuplicateName(proposedName, fudge);
    isDup = checkIfDuplicateName(proposedName, existingNames);
    fudge += 1;
  }

  return proposedName;
};

export const loadFile = (url, callback) => {
  const xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) callback(xhr.responseText);
  };
  // console.log('opening file');
  xhr.open('GET', url, true);
};

export const roughSizeOfObject = (object) => {
  const objectList: any[] = [];
  const stack = [object];
  let bytes = 0;

  while (stack.length) {
    const value = stack.pop();

    if (typeof value === 'boolean') {
      bytes += 4;
    } else if (typeof value === 'string') {
      bytes += value.length * 2;
    } else if (typeof value === 'number') {
      bytes += 8;
    } else if (typeof value === 'object' && objectList.indexOf(value) === -1) {
      objectList.push(value);
      for (const i in Object.keys(value)) {
        stack.push(value[i]);
      }
    }
  }
  return bytes;
};

export const copyText = (text) => {
  navigator.clipboard.writeText(text).then(() => {
    logger.log('Async: Copying to clipboard was successful!');
  }, () => {
    logger.log('Async: Could not copy text: ');
  });
};

export const debounce = (callback, wait) => {
  let timeoutId: number | undefined;
  return (...args) => {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => {
      callback.apply(null, args);
    }, wait);
  };
};

export const normalize = (object) => {
  const totalSum: any = Object.values(object).reduce((a: any, b: any) => a + b, 0);
  const keys = Object.keys(object);
  if (totalSum === 0) return;
  for (const key of keys) {
    object[key] /= totalSum;
  }
};

export const distance = (x1, y1, x2, y2) => Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);

export const intersect = (rect1, rect2) => !(rect1.right < rect2.left || rect1.bottom < rect2.top || rect1.left > rect2.right || rect1.top > rect2.bottom);

export const adjustScroll = (timer) => {
  let scrollSpeed = 0;
  const topCutoff = window.innerHeight * 0.2;
  const bottomCutoff = window.innerHeight - topCutoff;
  // Scroll automatically as block is dragged to top of screen.
  // Increase up to four times the speed towards the edges.
  if (window.mouseY < topCutoff) {
    scrollSpeed = 0.5 + 2.5 * ((topCutoff - window.mouseY) / topCutoff);
    scrollSpeed *= -1;
  } else if (window.mouseY > bottomCutoff) {
    scrollSpeed = 0.5 + 2.5 * ((window.mouseY - bottomCutoff) / (window.innerHeight - bottomCutoff));
  }
  const scrollAmount = scrollSpeed * timer;
  const scroller = document.getElementById('scroller');
  scroller.scrollBy(0, scrollAmount);
};

export const waitFor = (conditionFunction, ...args) => {
  const poll = (resolve) => {
    if (conditionFunction(...args)) resolve();
    else setTimeout(() => poll(resolve), 200);
  };
  return new Promise(poll);
};

export const getSheetsUrl = (from) => {
  const rootURL = 'https://accounts.google.com/o/oauth2/v2/auth';
  const options = {
    response_type: 'code',
    scope: 'https://www.googleapis.com/auth/spreadsheets.readonly',
    state: from,
  };
  const qs = new URLSearchParams(options);
  console.log(`${rootURL}?${qs.toString()}`);
  return `${rootURL}?${qs.toString()}`;
};

export const arrayIntersection = (array1, array2) => array1.filter((value) => array2.includes(value));
