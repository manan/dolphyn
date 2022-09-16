export interface codeObject {
  codeFirst?: string | null,
  codeSecond?: string | null,
  codeToUse?: string | null,
}

export interface outputObject {
  pageSubtype?: string | null,
  fromDolphynComponent?: boolean,
  code: string | null,
}

export interface variableObject {
  name: string,
  type: string,
  info: string,
}

export interface headerStatsObject {
  name: any,
  value: any,
}

export interface kernelObject {
  batchTableData: any,
  filteredRows: number,
  headerList: string[],
  headerType: string[],
  headerStats?: any,
  headerPlotData?: any,
}

export interface scrollOptionsType {
  behavior?: string | null,
  block?: string | null,
}

export interface richTextSimpleNode {
  type: string,
  text: string,
}
export interface richTextNode {
  type: string,
  content?: richTextSimpleNode[],
  attrs?: { level: number },
}

export interface componentSlotObject {
  componentId: string,
  index: number,
}

export interface parentMiniObject {
  parentId?: string,
  parentPageSubtype?: string,
}
