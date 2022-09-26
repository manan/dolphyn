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
  isDragging?: boolean;
}

export interface BlockObjects {
  [key: string]: BlockObject;
}
