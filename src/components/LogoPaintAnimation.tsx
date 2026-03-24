'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

/**
 * Props interface for LogoPaintAnimation component
 * Defines all configurable properties for the canvas animation
 */
export interface LogoPaintAnimationProps {
  /**
   * URL/path to the logo image to animate
   * @default '/assets/logo-golian.png'
   */
  src?: string;

  /**
   * Animation duration in milliseconds
   * @default 2500
   */
  duration?: number;

  /**
   * Additional CSS classes to apply to the container div
   * @default undefined
   */
  className?: string;

  /**
   * Whether the animation should play on component mount
   * @default true
   */
  animate?: boolean;

  /**
   * Callback function fired when animation completes
   * @default undefined
   */
  onComplete?: () => void;

  /**
   * ARIA label for the canvas element (accessibility)
   * @default 'Golian logo animation'
   */
  ariaLabel?: string;
}

/**
 * LogoPaintAnimation Component
 * 
 * A React component that renders a canvas-based animation of a logo
 * that progressively reveals the image line-by-line from top to bottom.
 * 
 * Features:
 * - Smooth 60 FPS animation using requestAnimationFrame
 * - Respects prefers-reduced-motion accessibility setting
 * - Full TypeScript type safety
 * - Proper error handling for image loading failures
 * - Device pixel ratio scaling for retina displays
 * - ARIA labeling for screen reader compatibility
 * 
 * @example
 * ```tsx
 * <LogoPaintAnimation 
 *   src="/assets/logo-golian.png"
 *   duration={2500}
 *   onComplete={() => console.log('Animation done')}
 * />
 * ```
 */
export const LogoPaintAnimation: React.FC<LogoPaintAnimationProps> = ({
  src = '/assets/logo-golian.png',
  duration = 2500,
  className = '',
  animate = true,
  onComplete,
  ariaLabel = 'Golian logo animation',
}) => {
  // Constants - Match actual logo dimensions (875×161)
  // Using proportional scaling: 875:161 aspect ratio
  const CANVAS_WIDTH = 875;
  const CANVAS_HEIGHT = 161;

  // Refs for DOM elements and state persistence
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // State for animation and error tracking
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);
  const [sourceImageData, setSourceImageData] = useState<ImageData | null>(null);

   /**
     * Animation frame callback - executed once per frame
     * Calculates reveal line and draws progressively revealed logo with animated gradient color overlay
     */
    const animateFrame = useCallback(() => {
      if (!canvasRef.current || !sourceImageData || isReducedMotion || isComplete) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const now = performance.now();
      if (startTimeRef.current === null) {
        startTimeRef.current = now;
      }

      const elapsed = now - startTimeRef.current;
      const currentProgress = Math.min(elapsed / duration, 1);

      // Clear canvas completely
      ctx.fillStyle = 'transparent';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Calculate how many pixels from the top to reveal
      const revealLinePixels = Math.floor(currentProgress * CANVAS_HEIGHT);

      // Draw the revealed portion with animated gradient color overlay
      const { data, width } = sourceImageData;
      const pixelsPerRow = width * 4; // RGBA = 4 bytes per pixel

      // Create animated gradient that moves with the reveal
      const gradient = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
      
      // Animated gradient: moves from top to bottom with the reveal
      const gradientStart = Math.max(0, (currentProgress * CANVAS_HEIGHT) - 40);
      
      // Golian gradient colors: blue -> teal -> green -> yellow
      gradient.addColorStop(0, 'rgba(59, 130, 246, 0)');        // transparent blue
      gradient.addColorStop(0.5, 'rgba(20, 184, 184, 0.8)');    // teal with high opacity
      gradient.addColorStop(1, 'rgba(34, 197, 94, 0)');         // transparent green

      ctx.fillStyle = gradient;
      ctx.globalAlpha = 0.6;

      for (let y = 0; y < revealLinePixels; y++) {
        // Draw original image data
        const imageData = new ImageData(
          new Uint8ClampedArray(data.slice(y * pixelsPerRow, (y + 1) * pixelsPerRow)),
          width,
          1
        );
        ctx.putImageData(imageData, 0, y);

        // Apply animated gradient overlay on each line
        ctx.globalAlpha = Math.max(0, 0.4 - Math.abs(y - gradientStart) / 40);
        ctx.fillRect(0, y, CANVAS_WIDTH, 1);
      }

      // Reset global alpha for next frame
      ctx.globalAlpha = 1;

      // Check if animation is complete
      if (currentProgress >= 1) {
        // Draw full image at the end
        ctx.globalAlpha = 1;
        ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        const fullImageData = sourceImageData;
        ctx.putImageData(fullImageData, 0, 0);
        
        setIsComplete(true);
        onComplete?.();
      } else {
        animationFrameRef.current = requestAnimationFrame(animateFrame);
      }
    }, [sourceImageData, duration, isReducedMotion, isComplete, onComplete]);

  /**
   * Effect 1: Detect prefers-reduced-motion media query
   * Checks if user has accessibility settings to reduce motion
   */
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);

    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  /**
   * Effect 2: Load image and setup canvas
   * Preloads the logo image, extracts pixel data, and initializes canvas context
   */
  useEffect(() => {
    if (!animate || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      setError('Canvas 2D context not available');
      return;
    }

    // Scale canvas for device pixel ratio (retina displays)
    const dpr = window.devicePixelRatio || 1;
    canvas.width = CANVAS_WIDTH * dpr;
    canvas.height = CANVAS_HEIGHT * dpr;
    ctx.scale(dpr, dpr);

    // Create and load image
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      // Create offscreen buffer and draw image
      const offscreenCanvas = document.createElement('canvas');
      offscreenCanvas.width = CANVAS_WIDTH;
      offscreenCanvas.height = CANVAS_HEIGHT;
      const offscreenCtx = offscreenCanvas.getContext('2d');

      if (!offscreenCtx) {
        setError('Failed to create canvas context');
        return;
      }

      offscreenCtx.drawImage(img, 0, 0);

      // Extract pixel data from offscreen canvas
      const imgData = offscreenCtx.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      setSourceImageData(imgData);

      // If user prefers reduced motion, show full logo instantly
      if (isReducedMotion) {
        ctx.drawImage(img, 0, 0);
        setIsComplete(true);
        onComplete?.();
      }
    };

    img.onerror = () => {
      setError('Failed to load logo image');
    };

    imageRef.current = img;
  }, [animate, src, isReducedMotion, onComplete]);

  /**
   * Effect 3: Start animation loop when image data is ready
   * Triggers animation only after image is loaded and pixel data extracted
   */
  useEffect(() => {
    if (sourceImageData && animate && !isReducedMotion && !isComplete) {
      startTimeRef.current = null;
      animationFrameRef.current = requestAnimationFrame(animateFrame);
    }

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [sourceImageData, animate, isReducedMotion, isComplete, animateFrame]);

  /**
   * Effect 4: Cleanup on component unmount
   * Ensures animation frame is cancelled to prevent memory leaks
   */
  useEffect(() => {
    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className={`w-full flex justify-center items-center ${className}`}>
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        aria-label={ariaLabel}
        role="img"
        tabIndex={-1}
        style={{
          // Canvas internal dimensions for rendering accuracy
          // Display size via CSS (responsive) - maintained aspect ratio 875:161
          maxWidth: '100%',
          maxHeight: '300px',
          width: 'auto',
          height: 'auto',
          backgroundColor: 'transparent',
          display: 'block',
          objectFit: 'contain',
        }}
      />
      {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
    </div>
  );
};

export default LogoPaintAnimation;
