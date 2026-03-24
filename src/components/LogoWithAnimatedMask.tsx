'use client';

import Image from 'next/image';
import React, { CSSProperties, useMemo } from 'react';

/**
 * Props interface for the LogoWithAnimatedMask component.
 * Defines all properties that can be passed to the component.
 */
export interface LogoWithAnimatedMaskProps {
  /** Image source URL or path */
  src: string;

  /** Accessibility alt text for the logo */
  alt: string;

  /** Image width in pixels */
  width: number;

  /** Image height in pixels */
  height: number;

  /** Additional CSS classes for the wrapper div (optional) */
  className?: string;

  /** Enable/disable animation (default: true) */
  animate?: boolean;
}

/**
 * Component type definition for the LogoWithAnimatedMask component.
 * Ensures TypeScript type safety for component usage.
 */
export type LogoWithAnimatedMaskComponent = React.FC<LogoWithAnimatedMaskProps>;

/**
 * LogoWithAnimatedMask Component
 *
 * A reusable wrapper component that transforms static logos into dynamic branded assets
 * using SVG mask-based animation. The component layers a desaturated base image with an
 * animated cyan-to-purple gradient overlay, applying the existing shimmer keyframe for motion.
 *
 * @param props - Component props
 * @returns JSX.Element - The rendered logo with optional animation overlay
 *
 * @example
 * ```tsx
 * <LogoWithAnimatedMask
 *   src="/assets/logo-golian.png"
 *   alt="Golian Logo"
 *   width={150}
 *   height={50}
 *   className="h-10 w-auto"
 *   animate={true}
 * />
 * ```
 */
const LogoWithAnimatedMask: LogoWithAnimatedMaskComponent = ({
  src,
  alt,
  width,
  height,
  className = '',
  animate = true,
}) => {
  return (
    <div 
      className={`relative inline-block ${className}`}
      style={{
        width: '100%',
        maxWidth: `${width}px`,
        lineHeight: 0,
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    >
      {/* 1. Logo Base (Color Original - Siempre nítido y visible) */}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="relative z-0"
        style={{ 
          width: '100%', 
          height: 'auto', 
          display: 'block',
        }}
        priority
      />

      {/* 2. Capa de Brillo/Color Dinámica (Ping-Pong) */}
      {animate && (
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ mixBlendMode: 'plus-lighter' }} // Mezcla aditiva para un brillo más "neón" y moderno
        >
          <div 
            className="absolute inset-0 w-[200%] h-full"
            style={{
              backgroundImage: 'linear-gradient(90deg, rgba(0,212,255,0) 0%, rgba(0,212,255,0.6) 30%, rgba(124,58,237,0.6) 50%, rgba(0,212,255,0.6) 70%, rgba(0,212,255,0) 100%)',
              animation: 'hero-shimmer-pingpong 5s ease-in-out infinite alternate',
            }}
          />
        </div>
      )}
    </div>
  );
};

export default LogoWithAnimatedMask;
