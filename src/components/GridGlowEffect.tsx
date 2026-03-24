'use client';

import { useEffect, useRef, useCallback } from 'react';

interface GridGlowEffectProps {
  gridSize?: number;
  glowRadius?: number;
  lineWidth?: number;
}

const COLORS = {
  cyan: '#00d4ff',
  purple: '#7c3aed',
  pink: '#a855f7'
};

export default function GridGlowEffect({
  gridSize = 50,
  glowRadius = 200,
  lineWidth = 1
}: GridGlowEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animationRef = useRef<number | null>(null);
  const dimensionsRef = useRef({ width: 0, height: 0 });
  const trailRef = useRef<Array<{ x: number; y: number; time: number }>>([]);

  const drawGrid = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const { width, height } = dimensionsRef.current;
    const mouse = mouseRef.current;
    const now = Date.now();

    // Update trail
    trailRef.current = trailRef.current.filter(p => now - p.time < 800);
    if (mouse.x > 0) {
      trailRef.current.push({ x: mouse.x, y: mouse.y, time: now });
    }

    ctx.clearRect(0, 0, width, height);

    // Draw grid lines
    ctx.lineWidth = lineWidth;

    for (let x = 0; x <= width; x += gridSize) {
      for (let y = 0; y <= height; y += gridSize) {
        // Calculate distance to mouse for glow effect
        const dx = mouse.x - x;
        const dy = mouse.y - y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Calculate distance to trail points for lingering glow
        let trailIntensity = 0;
        for (const point of trailRef.current) {
          const tdx = point.x - x;
          const tdy = point.y - y;
          const tDist = Math.sqrt(tdx * tdx + tdy * tdy);
          if (tDist < glowRadius * 0.4) {
            const timeFactor = (800 - (now - point.time)) / 800;
            trailIntensity = Math.max(trailIntensity, (1 - tDist / (glowRadius * 0.4)) * timeFactor * 0.15);
          }
        }

        const totalIntensity = Math.max(0, 1 - distance / glowRadius) + trailIntensity;
        
        if (totalIntensity > 0.01) {
          // Enhanced glow effect on edges
          const intensity = Math.min(1, totalIntensity);
          
          // Create gradient for this intersection
          const gradient = ctx.createRadialGradient(
            mouse.x, mouse.y, 0,
            mouse.x, mouse.y, glowRadius
          );
          
          // Soft multi-color glow effect with lower intensity
          gradient.addColorStop(0, `rgba(0, 212, 255, ${intensity * 0.25})`);
          gradient.addColorStop(0.2, `rgba(0, 180, 255, ${intensity * 0.18})`);
          gradient.addColorStop(0.4, `rgba(124, 58, 237, ${intensity * 0.12})`);
          gradient.addColorStop(0.7, `rgba(168, 85, 247, ${intensity * 0.06})`);
          gradient.addColorStop(1, 'rgba(168, 85, 247, 0)');

          // Horizontal line with glow
          ctx.strokeStyle = gradient;
          ctx.lineWidth = lineWidth + intensity * 0.8;
          ctx.globalAlpha = intensity * 0.7;
          
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + gridSize, y);
          ctx.stroke();

          // Vertical line with glow
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + gridSize);
          ctx.stroke();

          // Draw soft edge points at intersections
          if (intensity > 0.2) {
            ctx.beginPath();
            ctx.arc(x, y, intensity * 1.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 212, 255, ${intensity * 0.35})`;
            ctx.fill();
            // Removed white core for softer effect
          }
        } else {
          // Barely visible base grid
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
          ctx.lineWidth = lineWidth;
          ctx.globalAlpha = 0.5;
          
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + gridSize, y);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + gridSize);
          ctx.stroke();
        }
      }
    }

    // Add subtle ambient glow around mouse
    if (mouse.x > 0) {
      const ambientGradient = ctx.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, 100
      );
      ambientGradient.addColorStop(0, 'rgba(0, 212, 255, 0.06)');
      ambientGradient.addColorStop(0.5, 'rgba(124, 58, 237, 0.03)');
      ambientGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.globalAlpha = 1;
      ctx.fillStyle = ambientGradient;
      ctx.fillRect(mouse.x - 100, mouse.y - 100, 200, 200);
    }

    ctx.globalAlpha = 1;
    animationRef.current = requestAnimationFrame(drawGrid);
  }, [gridSize, glowRadius, lineWidth]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      dimensionsRef.current = { width: window.innerWidth, height: window.innerHeight };
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    animationRef.current = requestAnimationFrame(drawGrid);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [drawGrid]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
