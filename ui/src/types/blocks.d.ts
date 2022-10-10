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

export interface BlockConfig {
  background: {
    id: string;
    value: string | undefined;
    valueType: string;
    selectedId: string | undefined,
  };
  content: {
    id: string,
    value: string | undefined,
    valueType: string,
  };
  icons: {
    id: string,
    value: string | undefined,
    selectedId: string | undefined,
  };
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
