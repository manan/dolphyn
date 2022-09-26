export interface BlockObject {
  id: string;
  translate: {
    x: number;
    y: number;
  };
  width: number;
  height: number;
  title?: string;
  isDragging?: boolean;
}

export interface BlockObjects {
  [key: string]: BlockObject;
}
