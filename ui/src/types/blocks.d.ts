export interface BlockObject {
  id: string;
  translate: {
    x: number;
    y: number;
  };
  width: {
    units: number;
    display: string;
    density: string;
  };
  height: {
    units: number;
    display: string;
    density: string;
  };
  title?: string;
  parentId: string | null;
  isDeleted?: boolean;
  pageType?: string;
  pageSubtype?: string | null;
}

export interface BlockObjects {
  [key: string]: BlockObject;
}
