export interface PositionForDisplay {
  width: number;
  height: number;
  x: number;
  y: number;
  setByUser: boolean;
  density: string;
}

export interface Position {
  [key: string]: PositionForDisplay;
}

export interface BlockObject {
  id: string;
  title?: string;
  parentId: string | null;
  isDeleted?: boolean;
  pageType?: string | null;
  pageSubtype?: string | null;
  config?: any;
  position?: Position;
}

export interface BlockObjects {
  [key: string]: BlockObject;
}
