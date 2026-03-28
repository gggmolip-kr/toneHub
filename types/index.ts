export type NodeType = 'guitar' | 'pedal' | 'amp' | 'cab';

export interface KnobConfig {
  name: string;
  value: number; // 0-100
}

export interface ChainNode {
  id: string;
  type: NodeType;
  name: string;
  color: string;
  knobs: KnobConfig[];
}

export interface ToneSnapshot {
  id: string;
  name: string;
  memo: string;
  chain: ChainNode[];
  createdAt: number;
  version: number;
}

export interface PedalPreset {
  brand: string;
  name: string;
  type: NodeType;
  subcategory: string;
  color: string;
  knobs: KnobConfig[];
}
