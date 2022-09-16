/* eslint-disable no-param-reassign */
/* eslint-disable spaced-comment */
/* eslint-disable max-len */
/* eslint-disable import/first */
/* eslint-disable object-curly-newline */
/* eslint-disable import/prefer-default-export */
/* eslint-disable no-unused-vars */
/* eslint-disable arrow-body-style */
// import { CharCategory } from '@codemirror/state';

import { completeAnyWord } from '@codemirror/autocomplete';
// import { syntaxTree } from '@codemirror/language';

import { uniq, isEqual } from 'lodash';
import mlLibs from './python-hint-ml';
import stlLibs from './python-hint-standard';
import * as dolphynHint from './python-hint-dolphyn';
import * as sqlHint from './sql-hint';
import autocomplete from './autocomplete';
import * as cm6BasicFunctions from './cm6BasicFunctions';

// challenges
// dont show / menu if inside quotes - it's likely to be a file string

// wrapper on autocomplete functions - very useful to figure out where are we in the syntax tree
// const ifNotIn = (nodes, source) => {
//   return (context) => {
//     for (let pos = syntaxTree(context.state).resolve(context.pos, -1); pos; pos = pos.parent) {
//       if (nodes.indexOf(pos.name) > -1) return null;
//     }
//     return source(context);
//   };
// };

const pythonKeywords = 'and del from not while as elif global or with assert else if pass yield'
+ 'break except import class exec in raise continue finally is return def for lambda try ';
const pythonKeywordsL = pythonKeywords.split(' ');
// const pythonKeywordsU = pythonKeywords.toUpperCase().split(' ');

const pythonBuiltins = 'abs divmod input open staticmethod all enumerate int ord str '
+ 'any eval isinstance pow sum basestring execfile issubclass print super'
+ 'bin file iter property tuple bool filter len range type'
+ 'bytearray float list raw_input unichr callable format locals reduce unicode'
+ 'chr frozenset long reload vars classmethod getattr map repr xrange'
+ 'cmp globals max reversed zip compile hasattr memoryview round __import__'
+ 'complex hash min set apply delattr help next setattr buffer'
+ 'dict hex object slice coerce dir id oct sorted intern ';
// const pythonBuiltinsL = pythonBuiltins.split(' ').join('() ').split(' ');
// const pythonBuiltinsU = pythonBuiltins.toUpperCase().split(' ').join('() ').split(' ');
const pythonBuiltinsL = pythonBuiltins.split(' ');
// const pythonBuiltinsU = pythonBuiltins.toUpperCase().split(' ');

const builtInFunctionsWithParentheses = [
  'abs()',
  'all()',
  'any()',
  'ascii()',
  'bin()',
  'breakpoint()',
  'callable()',
  'chr()',
  'classmethod()',
  'compile()',
  'delattr()',
  'dir()',
  'divmod()',
  'enumerate()',
  'eval()',
  'exec()',
  'filter()',
  'format()',
  'getattr()',
  'globals()',
  'hasattr()',
  'hash()',
  'help()',
  'hex()',
  'id()',
  'input()',
  'isinstance()',
  'issubclass()',
  'iter()',
  'len()',
  'locals()',
  'map()',
  'max()',
  'min()',
  'next()',
  'oct()',
  'open()',
  'ord()',
  'pow()',
  'print()',
  'repr()',
  'reversed()',
  'round()',
  'setattr()',
  'sorted()',
  'staticmethod()',
  'sum()',
  'super()',
  'vars()',
  'zip()',
  '__import__()',
];

const builtInClassesWithParentheses = [
  'bool()',
  'bytearray()',
  'bytes()',
  'complex()',
  'dict()',
  'float()',
  'frozenset()',
  'int()',
  'list()',
  'memoryview()',
  'object()',
  'property()',
  'range()',
  'set()',
  'slice()',
  'str()',
  'tuple()',
  'type()',
];

const buildCustomList = () => {
  let allOptions = [];
  const customClasses = builtInClassesWithParentheses.map((c) => ({ type: 'class', label: c }));
  allOptions = [...allOptions, ...customClasses];
  const customFunctions = builtInFunctionsWithParentheses.map((c) => ({ type: 'function', label: c }));
  allOptions = [...allOptions, ...customFunctions];
  const customBuiltIns = pythonBuiltinsL.map((c) => ({ type: 'keyword', label: c }));
  allOptions = [...allOptions, ...customBuiltIns];
  const customKeywords = pythonKeywordsL.map((c) => ({ type: 'keyword', label: c }));
  allOptions = [...allOptions, ...customKeywords];
  const customVariables = dolphynHint.specialWords.map((c) => ({ type: 'variable', label: c }));
  allOptions = [...allOptions, ...customVariables];
  const customMLLibs = mlLibs.mlLibs.map((c) => ({ type: 'class', label: c }));
  allOptions = [...allOptions, ...customMLLibs];
  const customStlLibs = stlLibs.stlLibs.map((c) => ({ type: 'class', label: c }));
  allOptions = [...allOptions, ...customStlLibs];
  return allOptions;
};

const buildCustomSQLList = () => {
  const customSQLKeywords = uniq(sqlHint.sqlKeywords).map((c) => ({ type: 'keyword', label: c }));
  return customSQLKeywords;
};

const isTokenDangerous = (token) => token === '/' || token === '' || token === '@' || token === '$' || token.includes('/');

const isNextPosCharacter = (context, to) => {
  const nextChar = (context.state.sliceDoc(to, to + 1) ?? '');
  return !(nextChar === '' || nextChar === '\n' || nextChar === ']' || nextChar === ')' || nextChar === '}' || nextChar === '\'' || nextChar === '"');
};

export const fullAutoCompletePython = (context, vueContext) => {
  const t1 = performance.now();
  const msg = autocomplete.kernelQuery(vueContext, cm6BasicFunctions.getCode(vueContext.editor), cm6BasicFunctions.getCursor(vueContext.editor), null);
  vueContext.emitter.emit('query-autocomplete', { msg });
  let returnObject = completeAnyWord(context);
  if (returnObject == null) {
    returnObject = {
      options: [],
    };
  }
  if (!isEqual(vueContext.tokensForAutoComplete, returnObject.options)) {
    vueContext.tokensForAutoComplete = [...returnObject.options];
  }

  if (returnObject == null) {
    return {
      ...returnObject,
      options: [],
    };
  }

  const { from } = returnObject;
  const to = context.state.selection.main.head;
  const token = context.state.sliceDoc(from, to).trim();
  if (isTokenDangerous(token) || isNextPosCharacter(context, to) || vueContext.keyOverride) {
    return {
      ...returnObject,
      options: [],
    };
  }
  let jupyterList = [];
  if (vueContext.autoCompleteListFromJupyter.length > 0) {
    jupyterList = vueContext.autoCompleteListFromJupyter.filter((x) => x.label.startsWith(token));
  }
  // console.log(jupyterList);

  const customList = buildCustomList();
  const newOptions = uniq([...vueContext.allWordList, ...returnObject.options, ...customList, ...jupyterList]);
  returnObject.options = newOptions;
  const t2 = performance.now();
  vueContext.logPerformance('autocomplete', t1, t2);
  return returnObject;
};

export const fullAutoCompleteSQL = (context, vueContext) => {
  const returnObject = completeAnyWord(context);
  if (returnObject == null) {
    return {
      ...returnObject,
      options: [],
    };
  }
  const { from } = returnObject;
  const to = context.state.selection.main.head;
  const token = context.state.sliceDoc(from, to).trim();
  if (isTokenDangerous(token) || vueContext.keyOverride) {
    return {
      ...returnObject,
      options: [],
    };
  }

  const customList = buildCustomSQLList();
  returnObject.options = [...returnObject.options, ...customList];
  return returnObject;
};

export const fullAutoCompleteJSON = (context, vueContext) => {
  const returnObject = completeAnyWord(context);
  if (returnObject == null) {
    return {
      ...returnObject,
      options: [],
    };
  }
  const { from } = returnObject;
  const to = context.state.selection.main.head;
  const token = context.state.sliceDoc(from, to).trim();
  if (isTokenDangerous(token) || vueContext.keyOverride) {
    return {
      ...returnObject,
      options: [],
    };
  }

  returnObject.options = [...returnObject.options];
  return returnObject;
};

// const completeAnyWordExpanded = context => {
//   const options = [], seen = Object.create(null);
//   const cat = context.state.charCategorizer(context.pos);
//   let start = Math.max(0, context.pos - 50000 /* Range */), end = Math.min(context.state.doc.length, start + 50000 /* Range */ * 2);
//   let from = context.pos;
//   for (let cur = context.state.doc.iterRange(start, end), pos = start; !(cur.next()).done;) {
//     let { value } = cur, start = -1;
//     for (let i = 0;; i++) {
//       if (i < value.length && cat(value[i]) == CharCategory.Word) {
//         if (start < 0) {
//           start = i;
//         }
//       } else if (start > -1) {
//           if (pos + start <= context.pos && pos + i >= context.pos) {
//             from = pos + start;
//           }
//           else {
//             const word = value.slice(start, i);
//             if (!seen[word]) {
//               options.push({ type: "text", label: word });
//               seen[word] = true;
//             }
//           }
//           start = -1;
//       }
//       if (i == value.length) {
//         break;
//       }
//     }
//     pos += value.length;
//   }
//   return { from, options, span: /^\w*/ };
// };

// export const completeAnyWordSpecial = (context) => {
//   const options = [];
//   const seen = Object.create(null);
//   const cat = context.state.charCategorizer(context.pos);
//   let start = Math.max(0, context.pos - 50000 /* Range */);
//   const end = Math.min(context.state.doc.length, start + 50000 /* Range */ * 2);
//   let from = context.pos;
//   for (let cur = context.state.doc.iterRange(start, end), pos = start; !(cur.next()).done;) {
//     const { value } = cur;
//     start = -1;
//     for (let i = 0; ;i += 1) {
//       if (i < value.length && cat(value[i]) === CharCategory.Word) {
//         if (start < 0) {
//           start = i;
//         }
//       } else if (start > -1) {
//         if (pos + start <= context.pos && pos + i >= context.pos) {
//           from = pos + start;
//         } else {
//           const word = value.slice(start, i);
//           if (!seen[word]) {
//             options.push({ type: 'text', label: word });
//             seen[word] = true;
//           }
//         }
//         start = -1;
//       }
//       if (i === value.length) {
//         break;
//       }
//     }
//     pos += value.length;
//   }
//   return { from, options, span: /^\w*/ };
// };
