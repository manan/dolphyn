export interface colorConfig {
  formatId: string;
  colorId: string;
  isHeatmap: boolean;
}

export interface tableColumn {
  text: string;
  type: string;
  columnIndex: string;
  icon: string;
  id: string;
}

export interface tableColumnDict {
  id: string;
  isHidden?: boolean;
  name?: string;
  nameOriginal?: string;
  type?: string;
  typeOriginal?: string;
  origin?: string;
  creatorId?: string;
  colorConfig?: colorConfig;
  formatting?: any;
  width?: number;
  stats?: any;
}

export interface tableRow {
  id: string;
  isHidden?: boolean;
}

export type TableCellType = string | number | null;

export interface TableCoreData {
  [key: string]: TableCellType[];
}

export interface TableOperation {
  name: string;
  key: string;
  context: any;
  status: string;
}
