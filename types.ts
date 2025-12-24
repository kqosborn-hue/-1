
export enum TreeState {
  CHAOS = 'CHAOS',
  FORMED = 'FORMED'
}

export interface GestureData {
  state: TreeState;
  handX: number; // -1 to 1
  handY: number; // -1 to 1
  isActive: boolean;
}

export interface OrnamentData {
  chaosPosition: [number, number, number];
  targetPosition: [number, number, number];
  color: string;
  type: 'box' | 'ball' | 'light';
  weight: number;
  scale: number;
}
