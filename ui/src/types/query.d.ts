import type { TableCellType } from './tables';

export interface QueryColumnData {
  [key: string]: TableCellType[];
}

export interface QueryExecutionMetaData {
  estimatedResponseSizeBytes: number,
  resourceTimeTakenMs: number,
  isPreview: boolean,
  resourceType: string,
  lastReceivedFromResourceAt: Date,
}

export interface QueryFull {
  queryData: QueryColumnData[],
  queryExecutionMetadata: QueryExecutionMetaData,
}

export interface Queries {
  [key: string]: QueryFull;
}
