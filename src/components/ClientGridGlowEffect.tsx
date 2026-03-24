'use client';

import dynamic from 'next/dynamic';

const GridGlowEffect = dynamic(() => import('./GridGlowEffect'), { 
  ssr: false
});

export default function ClientGridGlowEffect() {
  return <GridGlowEffect gridSize={50} glowRadius={250} lineWidth={0.5} />;
}
