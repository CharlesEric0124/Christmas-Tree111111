
export enum TreeState {
  CHAOS = 'CHAOS',
  FORMED = 'FORMED'
}

export interface HandData {
  isOpen: boolean;
  x: number;
  y: number;
  detected: boolean;
}

export interface ParticleData {
  position: [number, number, number];
  chaos: [number, number, number];
  color: string;
}
