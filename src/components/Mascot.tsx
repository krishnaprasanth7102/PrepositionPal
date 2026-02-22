"use client"

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

interface MascotProps {
  className?: string;
  size?: number;
}

export function Mascot({ className = "", size = 150 }: MascotProps) {
  const mascot = PlaceHolderImages.find(img => img.id === 'mascot');
  
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl -z-10 animate-pulse" />
      <div className="relative group">
        <Image
          src={mascot?.imageUrl || "https://picsum.photos/seed/scholarly-owl/200/200"}
          alt="Preposition Academy Mascot"
          width={size}
          height={size}
          className="rounded-full border-4 border-primary/20 bg-white p-2 object-contain shadow-lg transition-all group-hover:rotate-6 group-hover:scale-105"
          data-ai-hint="scholarly owl"
        />
        <div className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-sm">
          Hello!
        </div>
      </div>
    </div>
  );
}