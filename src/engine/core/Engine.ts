import { GameLoop } from './GameLoop';
import { EventBus } from './EventBus';
import type { GameState } from '../../types/game.types';

export interface EngineConfig {
  targetFPS?: number;
  enableDebug?: boolean;
}

/**
 * Main game engine class
 */
export class Engine {
  private gameLoop: GameLoop;
  private eventBus: EventBus;
  private gameState: GameState;
  private config: Required<EngineConfig>;
  private systems: Array<{ update: (deltaTime: number) => void }> = [];

  constructor(config: EngineConfig = {}) {
    this.config = {
      targetFPS: config.targetFPS ?? 60,
      enableDebug: config.enableDebug ?? false,
    };

    this.eventBus = new EventBus();
    this.gameState = {
      tick: 0,
      entities: new Map(),
      players: new Map(),
    };

    this.gameLoop = new GameLoop(
      (deltaTime) => this.update(deltaTime),
      (interpolation) => this.render(interpolation),
      this.config.targetFPS
    );

    if (this.config.enableDebug) {
      console.log('Engine initialized with config:', this.config);
    }
  }

  /**
   * Register a system to be updated each frame
   */
  registerSystem(system: { update: (deltaTime: number) => void }): void {
    this.systems.push(system);
  }

  /**
   * Start the engine
   */
  start(): void {
    this.eventBus.emit('engine:start');
    this.gameLoop.start();
  }

  /**
   * Stop the engine
   */
  stop(): void {
    this.gameLoop.stop();
    this.eventBus.emit('engine:stop');
  }

  /**
   * Update game logic
   */
  private update(deltaTime: number): void {
    this.gameState.tick++;

    // Update all registered systems
    for (const system of this.systems) {
      try {
        system.update(deltaTime);
      } catch (error) {
        console.error('System update error:', error);
      }
    }

    this.eventBus.emit('engine:update', { deltaTime, tick: this.gameState.tick });
  }

  /**
   * Render the game
   */
  private render(interpolation: number): void {
    this.eventBus.emit('engine:render', { interpolation });
  }

  /**
   * Get the event bus
   */
  getEventBus(): EventBus {
    return this.eventBus;
  }

  /**
   * Get the game state
   */
  getGameState(): GameState {
    return this.gameState;
  }

  /**
   * Check if engine is running
   */
  isRunning(): boolean {
    return this.gameLoop.running;
  }
}
