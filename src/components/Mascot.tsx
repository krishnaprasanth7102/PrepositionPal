"use client"

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface MascotProps {
  className?: string;
  size?: number;
}

export function Mascot({ className = "", size = 200 }: MascotProps) {
  const mascot = PlaceHolderImages.find(img => img.id === 'mascot');
  
  return (
    <div className={`relative flex items-center justify-center animate-float ${className}`}>
      <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl -z-10" />
      <Image
        src={mascot?.imageUrl || "https://picsum.photos/seed/mascot/200/200"}
        alt="PrepositionPal Mascot"
        width={size}
        height={size}
        className="rounded-full border-4 border-primary shadow-xl"
        data-ai-hint="cute mascot"
      />
    </div>
  );
}