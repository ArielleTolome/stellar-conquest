import { useEffect, useRef } from 'react';
import { GalaxyRenderer } from '../../../engine/rendering/GalaxyRenderer';
import { GalaxyGenerator } from '../../../game/procedural/GalaxyGenerator';

export const GameScreen = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<GalaxyRenderer | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Initialize renderer
    const renderer = new GalaxyRenderer(canvasRef.current, {
      width,
      height,
      backgroundColor: 0x000814,
    });
    rendererRef.current = renderer;

    // Generate galaxy
    const generator = new GalaxyGenerator();
    const systems = generator.generateGalaxy({
      width: 2000,
      height: 2000,
      systemCount: 100,
    });

    // Render star systems
    systems.forEach(system => {
      renderer.renderStarSystem(system);
    });

    // Set initial camera position (centered)
    renderer.setCamera(1000, 1000, 1);

    // Handle window resize
    const handleResize = () => {
      renderer.resize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Camera controls
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let cameraX = 1000;
    let cameraY = 1000;
    let zoom = 1;

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;

      cameraX -= dx / zoom;
      cameraY -= dy / zoom;

      renderer.setCamera(cameraX, cameraY, zoom);

      lastX = e.clientX;
      lastY = e.clientY;
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const zoomSpeed = 0.1;
      const delta = e.deltaY > 0 ? -zoomSpeed : zoomSpeed;

      zoom = Math.max(0.2, Math.min(3, zoom + delta));
      renderer.setCamera(cameraX, cameraY, zoom);
    };

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('wheel', handleWheel, { passive: false });

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('wheel', handleWheel);
      renderer.destroy();
    };
  }, []);

  return (
    <div style={{ width: '100%', height: '100vh', overflow: 'hidden', position: 'relative' }}>
      <canvas ref={canvasRef} />
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 10,
          color: 'white',
          fontFamily: 'monospace',
          fontSize: '12px',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          padding: '10px',
          borderRadius: '5px',
        }}
      >
        <div>🌌 Stellar Conquest: Galactic Dominion</div>
        <div style={{ marginTop: '10px', fontSize: '10px' }}>
          Controls:
          <br />
          • Drag to pan
          <br />
          • Scroll to zoom
          <br />• Click stars for info
        </div>
      </div>
    </div>
  );
};
