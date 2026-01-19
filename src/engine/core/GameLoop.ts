// Fixed timestep game loop for consistent simulation
export class GameLoop {
  private isRunning: boolean = false;
  private lastTime: number = 0;
  private accumulator: number = 0;
  private readonly fixedDeltaTime: number;
  private readonly maxFrameTime: number;
  private animationFrameId: number | null = null;

  private updateCallback: (deltaTime: number) => void;
  private renderCallback: (interpolation: number) => void;

  constructor(
    updateCallback: (deltaTime: number) => void,
    renderCallback: (interpolation: number) => void,
    targetFPS: number = 60
  ) {
    this.updateCallback = updateCallback;
    this.renderCallback = renderCallback;
    this.fixedDeltaTime = 1000 / targetFPS; // ms per frame
    this.maxFrameTime = this.fixedDeltaTime * 5; // Prevent spiral of death
  }

  /**
   * Start the game loop
   */
  start(): void {
    if (this.isRunning) return;

    this.isRunning = true;
    this.lastTime = performance.now();
    this.accumulator = 0;
    this.loop(this.lastTime);
  }

  /**
   * Stop the game loop
   */
  stop(): void {
    this.isRunning = false;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  /**
   * Main loop using requestAnimationFrame
   */
  private loop(currentTime: number): void {
    if (!this.isRunning) return;

    this.animationFrameId = requestAnimationFrame((time) => this.loop(time));

    // Calculate frame time
    let frameTime = currentTime - this.lastTime;
    this.lastTime = currentTime;

    // Prevent spiral of death
    if (frameTime > this.maxFrameTime) {
      frameTime = this.maxFrameTime;
    }

    this.accumulator += frameTime;

    // Fixed timestep updates
    while (this.accumulator >= this.fixedDeltaTime) {
      try {
        this.updateCallback(this.fixedDeltaTime / 1000); // Convert to seconds
      } catch (error) {
        console.error('Error in game update:', error);
      }
      this.accumulator -= this.fixedDeltaTime;
    }

    // Render with interpolation for smooth visuals
    const interpolation = this.accumulator / this.fixedDeltaTime;
    try {
      this.renderCallback(interpolation);
    } catch (error) {
      console.error('Error in game render:', error);
    }
  }

  /**
   * Check if loop is running
   */
  get running(): boolean {
    return this.isRunning;
  }
}
