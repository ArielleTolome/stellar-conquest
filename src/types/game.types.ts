// Core game types
export interface Coordinates {
  x: number;
  y: number;
}

export interface ResourceCost {
  credits?: number;
  minerals?: number;
  energy?: number;
  alloys?: number;
  research?: number;
  influence?: number;
  rare_crystals?: number;
  food?: number;
}

export interface Resources {
  credits: number;
  minerals: number;
  energy: number;
  alloys: number;
  research: number;
  influence: number;
  rare_crystals: number;
  food: number;
}

export interface Entity {
  id: string;
  type: string;
  position: Coordinates;
}

export interface StarSystem extends Entity {
  type: 'star_system';
  name: string;
  starType: 'blue' | 'white' | 'yellow' | 'orange' | 'red';
  planets: string[];
  ownerId?: string;
}

export interface Planet extends Entity {
  type: 'planet';
  name: string;
  systemId: string;
  planetType: 'continental' | 'desert' | 'ocean' | 'ice' | 'toxic' | 'barren';
  size: number;
  ownerId?: string;
  population?: number;
  buildings?: string[];
}

export interface Fleet extends Entity {
  type: 'fleet';
  name: string;
  ownerId: string;
  ships: { shipId: string; count: number }[];
  destination?: Coordinates;
}

export interface GameState {
  tick: number;
  entities: Map<string, Entity>;
  players: Map<string, PlayerState>;
}

export interface PlayerState {
  id: string;
  name: string;
  resources: Resources;
  income: Resources;
  ownedPlanets: string[];
  ownedFleets: string[];
}

export type EntityType = 'star_system' | 'planet' | 'fleet' | 'station';
