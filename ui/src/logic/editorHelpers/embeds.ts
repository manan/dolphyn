/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable object-curly-newline */
import { cloneDeep } from 'lodash';
import { nextTick } from 'vue';

import * as dataFunctions from '@/helpers/dataFunctions';
import * as helpers from '@/helpers/commonFunctions';
import * as constants from '@/utilities/constants';

import * as pageConfigFunctions from '@/helpers/pageConfigFunctions';

import * as componentHandlers from './componentHandlers';
import * as mouseHandlers from './mouseHandlers';
import * as workspace from './workspace';
import type { richTextNode } from './editor';

const sqlPlaceholder = '-- write sql code here';
// -- write sql code here
// SELECT * FROM <data source>;

export const completeEmbedAddition = async (context, componentId: string | null, parentId) => {
  const { id } = context.slashHelperContext;

  const codeSecondId = null;
  componentHandlers.addNewComponent(context, { codeFirstId: id as string, codeSecondId, componentId, deleteCodeFirst: true });

  await nextTick();

  if (componentHandlers.isMarkdownComponent(context, componentId)) {
    context.setBlockIdActive(componentId, 'bottom');
  }

  return {
    codeSecondId,
    componentId,
    codeFirstId: id,
  };
};

export const handleCursor = async (context, pageType, pageSubtype, codeFirstId, codeSecondId, componentId) => {
  context.setBlockIdActive(null);
  if (pageSubtype === 'md') return;
  await helpers.sleep(10);
  if (pageSubtype === 'sql' || pageType === 'api') {
    context.setBlockIdActive(componentId, 'bottom');
    return;
  }
  context.setBlockIdActive(codeSecondId);
};

export const addEmbed = async (context, parentId, pageType, pageSubtype, embedProps) => {
  // RichText pageType: embed, pageSubtype: md
  // SQL pageType: sql, pageSubtype: null
  // StatsBlock pageType: statsBlock, pageSubtype: null

  // CodeBlock pageType: block, pageSubtype: null
  // Model pageType: model, pageSubtype: sklearn, prophet etc
  // API pageType: api, pageSubtype: sklearn, prophet etc
  // DataConnection: pageType: data, pageSubtype: File Upload, Postgres etc

  const pageId = await context.$store.dispatch('modernPages/createPage', {
    parentId,
    pageType,
    pageSubtype,
    properties: {
      ...embedProps,
    },
  });
  const { codeSecondId, codeFirstId } = await completeEmbedAddition(context, pageId, parentId);
  await handleCursor(context, pageType, pageSubtype, codeFirstId, codeSecondId, pageId);
  const idx = componentHandlers.getIndexForBlock(context, pageId, 0);
  mouseHandlers.handleScroll(context, idx, { block: 'center' });
  return pageId;
};

export const actionButton = async (context) => {
  const embedProps = {
    config: {
      endpoints: [],
    },
  };
  const parentId = workspace.decideParentId(context, 'embed', 'actionButton');
  const pageId = await addEmbed(context, parentId, 'embed', 'actionButton', embedProps);
  return pageId;
};

// List of embeds to add, only have define data to be passed to the embed
export const markdown = async (context, textType = 'text', addSlash = false) => {
  if (textType === 'markdown') {
    textType = 'text';
  }

  let content: richTextNode[] = [
    {
      type: 'paragraph',
    },
  ];

  if (addSlash) {
    content = [
      {
        type: 'paragraph',
        content: [
          {
            text: '/',
            type: 'text',
          },
        ],
      },
    ];
  }

  if (textType === 'h1') {
    content = [
      {
        type: 'heading',
        attrs: { level: 1 },
      },
    ];
  }

  if (textType === 'h2') {
    content = [
      {
        type: 'heading',
        attrs: { level: 2 },
      },
    ];
  }
  if (textType === 'h3') {
    content = [
      {
        type: 'heading',
        attrs: { level: 3 },
      },
    ];
  }
  const embedProps = {
    outputs: {
      md: {
        type: 'doc',
        content,
      },
      keys: [],
      textType, // text, h1, h2, h3, callout,
      bgColorId: 'blue',
    },
  };
  if (textType === 'callout') {
    embedProps.outputs.bgColorId = 'blue'; // by default, we set callout to blue background
  }
  const parentId = workspace.decideParentId(context, 'embed', 'md');
  const pageId = await addEmbed(context, parentId, 'embed', 'md', embedProps);
  return pageId;
};

export const createData = async (context, pageSubtype) => {
  const embedProps = {
    outputs: {
      keys: [],
    },
    config: {
      props: dataFunctions.getConfigForDataType(pageSubtype),
    },
  };
  const parentId = workspace.decideParentId(context, 'data', pageSubtype);
  const pageId = await addEmbed(context, parentId, 'data', pageSubtype, embedProps);
  return pageId;
};

export const createSQL = async (context, sourceId) => {
  const embedProps = {
    code: sqlPlaceholder,
    outputs: {
      sql: {
        sourceId,
        outputDfName: 'df',
      },
      keys: [],
    },
  };
  const parentId = workspace.decideParentId(context, 'embed', 'sql');
  const pageId = await addEmbed(context, parentId, 'embed', 'sql', embedProps);
  return pageId;
};

export const createJSON = async (context, sourceId) => {
  const embedProps = {
    code: '{}',
    outputs: {
      json: {
        sourceId,
        collection: '',
        dbName: '',
        outputDfName: 'df',
        lastRunAt: null,
      },
      keys: [],
    },
  };
  const parentId = workspace.decideParentId(context, 'embed', 'json');
  const pageId = await addEmbed(context, parentId, 'embed', 'json', embedProps);
  return pageId;
};

export const pasteCodeForDataSource = (context, sourceId) => {
  const codeForData = context.getCodeForDataIdPages(sourceId) ?? '';
  const code = `\n${codeForData}\n`;
  const { id, currPos } = context.slashHelperContext;
  context.emitter.emit('add-code-to-editor', { id, code, pos: Math.max(currPos - 1 ?? 0, 0) });
};

export const saveModelEmbed = async (context) => {
  const embedProps = {
    outputs: {
      model: {
        sourceName: '',
        serializerName: '',
      },
      keys: [],
    },
  };
  const parentId = workspace.decideParentId(context, 'embed', 'model');
  // TODO - decide what happens with models - they are treated as embeds as of Dec 30, 2021 - this means they dont really get added to the model page
  const pageId = await addEmbed(context, parentId, 'embed', 'model', embedProps);
  return pageId;
};

export const createApiEmbed = async (context) => {
  const embedProps = {
    code: context.defaultApiTemplate,
    outputs: {
      api: {
        modelId: '',
        version: '',
        status: '',
        url: '',
      },
    },
    config: {
      props: pageConfigFunctions.PAGE_CONFIG_DEFAULT('api'),
    },
  };
  const parentId = workspace.decideParentId(context, 'api', null);
  const pageId = await addEmbed(context, parentId, 'api', null, embedProps);
  return pageId;
};

// DEBT - need to figure out how to add an embed of a block - cause the block is already created
export const embedBlock = async (context, pageId, parameters) => {
  const embedProps = {
    outputs: {
      block: {
        parameters,
      },
    },
  };
  const parentId = workspace.decideParentId(context, 'block', null);
  await addEmbed(context, parentId, 'block', null, embedProps);
  return pageId;
};

export const embedStatsBlock = async (context, name) => {
  // very specific set of names are allowed
  // shapiroTest
  const embedProps = {
    outputs: {
      statsBlock: {
        eventName: name,
      },
    },
  };
  const parentId = workspace.decideParentId(context, 'embed', 'statsBlock');
  const pageId = await addEmbed(context, parentId, 'embed', 'statsBlock', embedProps);
  return pageId;
};

export const embedInputParameter = async (context, parameterId) => {
  const embedProps = {
    title: `Input${(context.inputsInPage?.length ?? 0) + 1}`,
    outputs: {
      inputParameter: {
        parameterId,
        // value: {},
        // options: {},
      },
    },
  };
  const parentId = workspace.decideParentId(context, 'embed', 'inputParameter');
  const pageId = await addEmbed(context, parentId, 'embed', 'inputParameter', embedProps);
  return pageId;
};

export const createJSONPure = async (context, sourceId) => {
  const idx = componentHandlers.getIndexForBlock(context, sourceId, 0);
  if (idx === -1) return;

  const embedProps = {
    code: '{}',
    outputs: {
      json: {
        sourceId,
        collection: '',
        dbName: '',
        outputDfName: 'df',
      },
      keys: [],
    },
  };
  const parentId = workspace.decideParentId(context, 'embed', 'json');
  const pageId = await context.$store.dispatch('modernPages/createPage', {
    parentId,
    pageType: 'embed',
    pageSubtype: 'json',
    properties: {
      ...embedProps,
    },
  });
  const tempBlocks = cloneDeep(context.blocks);
  tempBlocks.splice(idx + 1, 0, pageId);
  context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocks });
};

export const createSQLPure = async (context, sourceId) => {
  const idx = componentHandlers.getIndexForBlock(context, sourceId, 0);
  if (idx === -1) return;

  const embedProps = {
    code: sqlPlaceholder,
    outputs: {
      sql: {
        sourceId,
        outputDfName: 'df',
      },
      keys: [],
    },
  };
  const parentId = workspace.decideParentId(context, 'embed', 'sql');
  const pageId = await context.$store.dispatch('modernPages/createPage', {
    parentId,
    pageType: 'embed',
    pageSubtype: 'sql',
    properties: {
      ...embedProps,
    },
  });
  const tempBlocks = cloneDeep(context.blocks);
  tempBlocks.splice(idx + 1, 0, pageId);
  context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocks });
};

// creates a table and then lazily hydrates it - table wont render until we get all the data back from the code execution
export const createTablePure = async (context, { sourceId, code, composite, query }) => {
  if (code === '') return;
  const idx = componentHandlers.getIndexForBlock(context, sourceId, 0);
  if (idx === -1) return;
  const componentId = await componentHandlers.createOutput(context, { code, pageSubtype: 'table', fromDolphynComponent: true });
  context.$store.dispatch('modernPages/updateOutputs', { pageId: componentId, outputs: { composite, query } });
  const tempBlocks = cloneDeep(context.blocks);
  tempBlocks.splice(idx + 1, 0, componentId);
  context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocks });
  await context.runCode(code, componentId);
  await nextTick();
  await helpers.sleep(200);
  componentHandlers.handleScroll(context, idx + 1, { block: 'center' });
};
