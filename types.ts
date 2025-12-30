
export interface CharacterStats {
  strength: number;
  dexterity: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
  constitution: number;
}

export interface Character {
  name: string;
  class: string;
  race: string;
  alignment: string;
  backstory: string;
  stats: CharacterStats;
  portraitUrl?: string;
}

export enum GenerationStep {
  IDLE = 'IDLE',
  GENERATING_DATA = 'GENERATING_DATA',
  GENERATING_PORTRAIT = 'GENERATING_PORTRAIT',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}
