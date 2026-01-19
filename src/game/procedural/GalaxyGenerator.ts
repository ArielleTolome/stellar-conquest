import type { StarSystem } from '../../types/game.types';

export interface GalaxyConfig {
  width: number;
  height: number;
  systemCount: number;
  seed?: number;
}

/**
 * Simple procedural galaxy generator
 */
export class GalaxyGenerator {
  private seed: number;

  constructor(seed?: number) {
    this.seed = seed ?? Math.random() * 1000000;
  }

  /**
   * Simple seeded random number generator
   */
  private random(): number {
    const x = Math.sin(this.seed++) * 10000;
    return x - Math.floor(x);
  }

  /**
   * Generate a random name for a star system
   */
  private generateName(): string {
    const prefixes = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta'];
    const suffixes = ['Prime', 'Secundus', 'Major', 'Minor', 'Proxima', 'Ultima', 'Nova'];
    const numbers = Array.from({ length: 100 }, (_, i) => (i + 1).toString());

    const prefix = prefixes[Math.floor(this.random() * prefixes.length)];
    const suffix = suffixes[Math.floor(this.random() * suffixes.length)];
    const number = numbers[Math.floor(this.random() * numbers.length)];

    return Math.random() > 0.5 ? `${prefix} ${suffix}` : `${prefix}-${number}`;
  }

  /**
   * Generate galaxy with star systems
   */
  generateGalaxy(config: GalaxyConfig): StarSystem[] {
    const systems: StarSystem[] = [];
    const starTypes: Array<'blue' | 'white' | 'yellow' | 'orange' | 'red'> = [
      'blue',
      'white',
      'yellow',
      'orange',
      'red',
    ];

    // Star type weights (yellow and orange are most common)
    const typeWeights = [0.05, 0.15, 0.35, 0.30, 0.15];

    for (let i = 0; i < config.systemCount; i++) {
      // Generate position with some clustering effect
      const angle = this.random() * Math.PI * 2;
      const distance = Math.pow(this.random(), 0.7) * Math.min(config.width, config.height) * 0.4;

      const x = config.width / 2 + Math.cos(angle) * distance;
      const y = config.height / 2 + Math.sin(angle) * distance;

      // Select star type based on weights
      let typeRoll = this.random();
      let selectedType = starTypes[0];
      let cumulativeWeight = 0;

      for (let j = 0; j < starTypes.length; j++) {
        cumulativeWeight += typeWeights[j];
        if (typeRoll <= cumulativeWeight) {
          selectedType = starTypes[j];
          break;
        }
      }

      // Random number of planets (1-8)
      const planetCount = Math.floor(this.random() * 8) + 1;
      const planetIds = Array.from({ length: planetCount }, (_, j) => `planet-${i}-${j}`);

      systems.push({
        id: `system-${i}`,
        type: 'star_system',
        name: this.generateName(),
        position: { x, y },
        starType: selectedType,
        planets: planetIds,
      });
    }

    return systems;
  }
}
