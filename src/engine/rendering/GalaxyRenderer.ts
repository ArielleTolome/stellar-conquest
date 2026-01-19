import * as PIXI from 'pixi.js';
import type { StarSystem } from '../../types/game.types';

export interface GalaxyRendererConfig {
  width: number;
  height: number;
  backgroundColor?: number;
}

/**
 * 2D Galaxy renderer using PixiJS
 */
export class GalaxyRenderer {
  private app: PIXI.Application;
  private starSystemsContainer: PIXI.Container;
  private stars: Map<string, PIXI.Graphics> = new Map();

  constructor(canvas: HTMLCanvasElement, config: GalaxyRendererConfig) {
    this.app = new PIXI.Application({
      view: canvas,
      width: config.width,
      height: config.height,
      backgroundColor: config.backgroundColor ?? 0x000011,
      antialias: true,
    });

    // Create container for star systems
    this.starSystemsContainer = new PIXI.Container();
    this.app.stage.addChild(this.starSystemsContainer);
  }

  /**
   * Render a star system
   */
  renderStarSystem(system: StarSystem): void {
    const star = new PIXI.Graphics();

    // Star color based on type
    const starColors: Record<string, number> = {
      blue: 0x4477ff,
      white: 0xffffff,
      yellow: 0xffff44,
      orange: 0xff8844,
      red: 0xff4444,
    };

    const color = starColors[system.starType] || 0xffffff;
    const size = 3 + Math.random() * 2; // 3-5 pixels

    // Draw star
    star.beginFill(color);
    star.drawCircle(0, 0, size);
    star.endFill();

    // Add glow effect
    star.beginFill(color, 0.3);
    star.drawCircle(0, 0, size * 2);
    star.endFill();

    star.position.set(system.position.x, system.position.y);

    // Add name label (only visible when zoomed in)
    const text = new PIXI.Text(system.name, {
      fontSize: 10,
      fill: 0xffffff,
    });
    text.position.set(size * 2, -size * 2);
    text.visible = false; // Hide by default
    star.addChild(text);

    // Make interactive
    star.eventMode = 'static';
    star.cursor = 'pointer';
    star.on('pointerover', () => {
      star.scale.set(1.5);
      text.visible = true;
    });
    star.on('pointerout', () => {
      star.scale.set(1);
      text.visible = false;
    });
    star.on('pointertap', () => {
      console.log('Clicked star system:', system.name);
      // Emit event for system selection
    });

    this.starSystemsContainer.addChild(star);
    this.stars.set(system.id, star);
  }

  /**
   * Update camera position
   */
  setCamera(x: number, y: number, zoom: number): void {
    this.starSystemsContainer.position.set(-x + this.app.screen.width / 2, -y + this.app.screen.height / 2);
    this.starSystemsContainer.scale.set(zoom);
  }

  /**
   * Clear all rendered objects
   */
  clear(): void {
    this.starSystemsContainer.removeChildren();
    this.stars.clear();
  }

  /**
   * Resize renderer
   */
  resize(width: number, height: number): void {
    this.app.renderer.resize(width, height);
  }

  /**
   * Destroy renderer
   */
  destroy(): void {
    this.app.destroy(true, { children: true });
  }

  /**
   * Get the PixiJS application
   */
  getApp(): PIXI.Application {
    return this.app;
  }
}
