
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { BlobConfig, LabSettings } from '../types';

interface CanvasRendererProps {
  blobs: BlobConfig[];
  settings: LabSettings;
  selectedId: string | null;
  onPointDrag: (id: string, x: number, y: number) => void;
  onSelect: (id: string | null) => void;
}

export const CanvasRenderer: React.FC<CanvasRendererProps> = ({ 
  blobs, settings, selectedId, onPointDrag, onSelect 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const timeRef = useRef<number>(0);
  
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (settings.isPlaying) {
      timeRef.current += 1 * settings.globalSpeed;
    }

    // Background
    ctx.fillStyle = settings.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Filter - apply global blur
    ctx.filter = `blur(${settings.blur}px)`;

    blobs.forEach(blob => {
      // Calculate animated position based on noise/sine
      const t = timeRef.current * blob.speed;
      const offsetX = Math.sin(t * blob.noiseFreq * 10) * blob.noiseAmp;
      const offsetY = Math.cos(t * blob.noiseFreq * 12) * blob.noiseAmp;

      const centerX = (blob.x / 100) * canvas.width + offsetX;
      const centerY = (blob.y / 100) * canvas.height + offsetY;

      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, blob.size);
      
      const rgb = hexToRgb(blob.color);
      const colorStr = rgb ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${blob.opacity})` : blob.color;

      gradient.addColorStop(0, colorStr);
      gradient.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = gradient;
      ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath();
      ctx.arc(centerX, centerY, blob.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalCompositeOperation = 'source-over';
    ctx.filter = 'none';

    // UI overlays (dots)
    if (settings.showPoints) {
      blobs.forEach(blob => {
        const t = timeRef.current * blob.speed;
        const offsetX = Math.sin(t * blob.noiseFreq * 10) * blob.noiseAmp;
        const offsetY = Math.cos(t * blob.noiseFreq * 12) * blob.noiseAmp;

        const centerX = (blob.x / 100) * canvas.width + offsetX;
        const centerY = (blob.y / 100) * canvas.height + offsetY;

        const isSelected = selectedId === blob.id;
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, isSelected ? 8 : 4, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#ffffff' : '#ffffff44';
        ctx.strokeStyle = '#00000044';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();

        if (isSelected) {
          ctx.beginPath();
          ctx.arc(centerX, centerY, 12, 0, Math.PI * 2);
          ctx.strokeStyle = '#6366f1';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });
    }

    animationRef.current = requestAnimationFrame(draw);
  }, [blobs, settings, selectedId]);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && canvasRef.current) {
        canvasRef.current.width = containerRef.current.offsetWidth;
        canvasRef.current.height = containerRef.current.offsetHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    animationRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [draw]);

  const handleMouseDown = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    // Find if we clicked a point
    let foundId: string | null = null;
    blobs.forEach(blob => {
      const t = timeRef.current * blob.speed;
      const offsetX = Math.sin(t * blob.noiseFreq * 10) * blob.noiseAmp;
      const offsetY = Math.cos(t * blob.noiseFreq * 12) * blob.noiseAmp;

      const px = (blob.x / 100) * canvas.width + offsetX;
      const py = (blob.y / 100) * canvas.height + offsetY;

      const dist = Math.sqrt((mx - px) ** 2 + (my - py) ** 2);
      if (dist < 20) {
        foundId = blob.id;
      }
    });

    onSelect(foundId);
    if (foundId) {
      setDraggingId(foundId);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingId || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / canvasRef.current.width) * 100;
    const y = ((e.clientY - rect.top) / canvasRef.current.height) * 100;

    onPointDrag(draggingId, x, y);
  };

  const handleMouseUp = () => setDraggingId(null);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full cursor-crosshair relative"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      
      {/* HUD Info */}
      <div className="absolute top-4 left-4 pointer-events-none select-none">
        <div className="bg-black/40 backdrop-blur-md border border-white/5 rounded-lg px-3 py-2 flex flex-col space-y-1">
          <div className="flex items-center space-x-2">
            <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">Canvas Status</span>
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></div>
          </div>
          <div className="mono text-[10px] text-zinc-400">
             FPS: 60 | RESOLUTION: {canvasRef.current?.width}x{canvasRef.current?.height}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper
function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}
