
export enum MemoryType {
  UserInput = 'USER_INPUT',
  Conjecture = 'CONJECTURE',
  Refutation = 'REFUTATION',
}

export interface Memory {
  id: string;
  content: string;
  type: MemoryType;
  timestamp: string;
  sourceIds?: string[];
  refutedById?: string; 
}
