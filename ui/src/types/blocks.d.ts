export interface BlockObject {
  id: string;
  width?: {
    units: number;
    display: string;
    density: string;
  };
  height?: {
    units: number;
    display: string;
    density: string;
  };
  x?: {
    units: number;
    display: string;
    density: string;
  },
  y?: {
    units: number;
    display: string;
    density: string;
  },
  title?: string;
  parentId: string | null;
  isDeleted?: boolean;
  pageType?: string | null;
  pageSubtype?: string | null;
  config?: any;
  position?: any;
}

export interface BlockObjects {
  [key: string]: BlockObject;
}
