
"use client"

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface MascotProps {
  className?: string;
  size?: number;
}

export function Mascot({ className = "", size = 150 }: MascotProps) {
  const mascot = PlaceHolderImages.find(img => img.id === 'mascot');
  
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="absolute inset-0 bg-primary/5 rounded-full blur-xl -z-10" />
      <Image
        src={mascot?.imageUrl || "https://picsum.photos/seed/scholarly-owl/200/200"}
        alt="Preposition Academy Mascot"
        width={size}
        height={size}
        className="rounded-full border-2 border-primary/20 bg-white p-1"
        data-ai-hint="scholarly owl"
      />
    </div>
  );
}
