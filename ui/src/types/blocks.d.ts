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
    value: string | null | undefined;
    selectedId: string | null | undefined,
  };
  content: {
    id: string,
    value: string | null | undefined,
  };
  icons: {
    id: string,
    value: string | null | undefined,
    selectedId: string | null | undefined,
  };
  borderRadius: {
    id: string,
    value: string | null | undefined,
    selectedId: string | null | undefined,
  };
  buttonStates: {
    id: string,
    value: string | null | undefined,
    selectedId: string | null | undefined,
  };
  actions: {
    id: string,
    value: string | null | undefined,
    selectedId: string | null |undefined,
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
