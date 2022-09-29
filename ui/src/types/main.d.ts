export interface Setting {
  users: string[];
  height: {
    mobile: number;
    tablet: number;
    laptop: number;
    desktop: number;
  }
}

export interface Settings {
  [key: string]: Setting;
}

export interface Variable {
  name: string;
  value: string | number | string[] | undefined;
  lastRun: string;
  lastRunBy: string;
}

export interface Query {
  name: string;
  query: string;
  data: any;
  lastRun: string;
  lastRunBy: string;
}

export interface GlobalState {
  [key: string]: Variable | Query;
}

export interface userObject {
  fname: string;
  lname: string;
  userId: string;
  orgId: string;
}

export interface PageConfig {
  rows?: any[];
  showDefaultView?: boolean;
}

export interface PageOutputs {
  data?: any;
}

export interface PageProperties {
  title?: string;
  code?: string;
  config?: PageConfig;
  contains?: string[];
  dependsOn?: string[];
  kernelId?: string;
  outputs?: PageOutputs;
  source?: string;
}

export interface PageMetaData {
  props?: any;
}

export interface PageAccessPerActor {
  access: string;
  id?: string;
  memberCount?: number;
  name?: string;
}

export interface PageAccessPerActorDict {
  [key: string]: PageAccessPerActor;
}
export interface PageAccess {
  public: any;
  team: PageAccessPerActorDict;
  users: PageAccessPerActorDict;
}
export interface PageObject {
  pageId: string;
  ownerId: string;
  orgId: string;
  pageType: string;
  pageSubtype: string;
  parentId: string;
  privacy: string;
  properties: PageProperties;
  outputs: PageOutputs;
  metaData: PageMetaData;
  access: PageAccess;
  accessAllowedForGivenUser: boolean;
  accessDictForGivenUser: PageAccessPerActor;
  isDeleted?: boolean;
  isHidden?: boolean;
  isPublic?: boolean;
}

export interface PageObjectAsArgument {
  pageId: string | null;
  ownerId: string;
  orgId: string;
  pageType: string;
  pageSubtype: string | null;
  parentId: string;
  privacy: string;
  properties: PageProperties;
  outputs: PageOutputs;
  metaData: PageMetaData;
  access: PageAccess;
  accessAllowedForGivenUser: boolean;
  accessDictForGivenUser: PageAccessPerActor;
  contains?: string[];
  isDeleted?: boolean;
  isHidden?: boolean;
  isPublic?: boolean;
  setAsCurrPage?: boolean;
}

export interface pageStore {
  [key: string]: PageObject;
}
