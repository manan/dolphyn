/* eslint-disable no-unused-vars */
import customAPILogo from '@/assets/logos/rest.svg';

const baseChild = {
  isRequired: true,
  title: 'Workspace Id',
  id: 'workspace_id',
  help: 'Unique ID for the workspace.',
  type: 'text',
  value: null,
  isQueryParameter: false,
};

const constructChildren = (config) => {
  const { headers = [], params = [] } = config;
  const result = [
    ...headers.filter((row) => row.key !== '').map((row) => ({
      ...row,
      isQueryParameter: true,
      title: row?.key,
      isRequired: true,
      subTitle: 'Header',
    })),
    ...params.filter((row) => row.key !== '').map(((row) => ({
      ...row,
      isQueryParameter: true,
      title: row?.key,
      isRequired: true,
      subTitle: 'Param',
    }))),
  ];
  return result;
};

const getQueryUrl = (config) => config?.endpoint?.value;

export const buildCustomAPIRows = (customAPIConnections) => {
  const baseRow = {
    title: '',
    subtitle: null,
    icon: customAPILogo,
    id: 'retrieveWorkspaceWorkspacesWorkspaceId',
    backButtonId: 'customAPI',
    hasConfig: true,
    children: [],
    queryFunction: () => '',
    keys: [],
  };
  return customAPIConnections.map((page) => ({
    ...baseRow,
    id: page?.pageId,
    title: page?.properties?.title,
    children: constructChildren(page?.properties?.config ?? {}),
    queryFunction: () => getQueryUrl(page?.properties?.config ?? {}),
  }));
};

export const buildCustomAPIRowForConnection = (connectionPage) => {
  const baseRow = {
    title: '',
    subtitle: null,
    icon: customAPILogo,
    id: 'retrieveWorkspaceWorkspacesWorkspaceId',
    backButtonId: 'customAPI',
    hasConfig: true,
    children: [],
    queryFunction: () => '',
    keys: [],
  };
  return {
    ...baseRow,
    id: connectionPage?.pageId,
    title: connectionPage?.properties?.title,
    children: constructChildren(connectionPage?.properties?.config ?? {}),
    queryFunction: () => getQueryUrl(connectionPage?.properties?.config ?? {}),
  };
};

export const dummy = null;
