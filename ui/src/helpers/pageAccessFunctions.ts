// https://www.notion.so/c1a5cc98d4a34a0f9d1c2cca5ab98a61?v=a6d690f10d4142aba65c0e74884fa1d3

export const allActions = {
  code: {
    view: false,
    edit: false,
    run: false,
  },
  outputs: {
    view: false,
    hide: false,
    style: false,
    edit: false,
    delete: false,
  },
  embeds: {
    view: false,
    hide: false,
    style: false,
    edit: false,
    delete: false,
  },
  comments: {
    view: false,
    edit: false,
    delete: false,
    resolve: false,
  },
  environment: {
    view: false,
    edit: false,
  },
  variables: {
    view: false,
  },
  kernel: {
    restart: false,
    interrupt: false,
  },
  pageMeta: {
    view: false,
    edit: false,
    delete: false,
  },
  pageConfig: {
    view: false,
    edit: false,
    delete: false,
  },
  page: {
    rename: false,
    style: false,
    duplicate: false,
    download: false,
    share: false,
    delete: false,
    viewBreadcrumb: false,
    viewOnPage: false,
    create: false,
  },
  image: {
    edit: false,
  },
};

export const viewAccess = {
  code: {
    ...allActions.code,
    view: true,
  },
  outputs: {
    ...allActions.outputs,
    view: true,
  },
  embeds: {
    ...allActions.embeds,
    view: true,
  },
  comments: {
    ...allActions.comments,
    view: true,
  },
  environment: {
    ...allActions.environment,
  },
  variables: {
    ...allActions.variables,
  },
  kernel: {
    ...allActions.kernel,
  },
  pageMeta: {
    ...allActions.pageMeta,
    view: true,
  },
  pageConfig: {
    ...allActions.pageConfig,
    view: true,
  },
  page: {
    ...allActions.page,
  },
  image: {
    ...allActions.image,
  },
};

export const commentAccess = {
  code: {
    ...viewAccess.code,
  },
  outputs: {
    ...viewAccess.outputs,
  },
  embeds: {
    ...viewAccess.embeds,
  },
  comments: {
    ...allActions.comments,
    edit: true,
    delete: true,
    resolve: true,
  },
  environment: {
    ...viewAccess.environment,
  },
  variables: {
    ...viewAccess.variables,
  },
  kernel: {
    ...viewAccess.kernel,
  },
  pageMeta: {
    ...viewAccess.pageMeta,
  },
  pageConfig: {
    ...viewAccess.pageConfig,
  },
  page: {
    ...viewAccess.page,
  },
  image: {
    ...allActions.image,
  },
};

export const editAccess = {
  code: {
    ...commentAccess.code,
    edit: true,
    run: true,
  },
  outputs: {
    ...commentAccess.outputs,
    hide: true,
    style: true,
    edit: true,
    delete: true,
  },
  embeds: {
    ...commentAccess.embeds,
    hide: true,
    style: true,
    edit: true,
    delete: true,
  },
  comments: {
    ...commentAccess.comments,
    edit: true,
    delete: true,
    resolve: true,
  },
  environment: {
    ...commentAccess.environment,
    view: true,
    edit: true,
  },
  variables: {
    ...commentAccess.variables,
    view: true,
  },
  kernel: {
    ...commentAccess.kernel,
    restart: true,
    interrupt: true,
  },
  pageMeta: {
    ...commentAccess.pageMeta,
    edit: true,
    delete: true,
  },
  pageConfig: {
    ...commentAccess.pageConfig,
    view: true,
    edit: true,
    delete: true,
  },
  page: {
    ...commentAccess.page,
    rename: true,
    style: true,
    duplicate: true,
    viewBreadcrumb: true,
    viewOnPage: true,
    create: true,
  },
  image: {
    ...allActions.image,
    edit: true,
  },
};

export const fullAccess = {
  code: {
    ...editAccess.code,
  },
  outputs: {
    ...editAccess.outputs,
  },
  embeds: {
    ...editAccess.embeds,
  },
  comments: {
    ...editAccess.comments,
  },
  environment: {
    ...editAccess.environment,
  },
  variables: {
    ...editAccess.variables,
  },
  kernel: {
    ...editAccess.kernel,
  },
  pageMeta: {
    ...editAccess.pageMeta,
  },
  pageConfig: {
    ...editAccess.pageConfig,
  },
  page: {
    ...editAccess.page,
    download: true,
    share: true,
    delete: true,
  },
  image: {
    ...allActions.image,
    edit: true,
  },
};

export const publicAccess = {
  ...viewAccess,
};

export const accessObject = {
  viewAccess,
  commentAccess,
  editAccess,
  fullAccess,
  publicAccess,
  noAccess: allActions,
};

export const permissionsObject = (access) => accessObject[access];
