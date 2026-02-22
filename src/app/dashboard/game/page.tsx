"use client"

import React, { useState, useEffect } from 'react';
import { Mascot } from '@/components/Mascot';
import { toast } from '@/hooks/use-toast';
import { Sparkles, RefreshCcw } from 'lucide-react';
import { RippleButton } from '@/components/RippleButton';
import { cn } from '@/lib/utils';

const zones = [
  { id: 'on', label: 'On the box', position: 'top-[-50px] md:top-[-60px] left-1/2 -translate-x-1/2' },
  { id: 'inside', label: 'Inside the box', position: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' },
  { id: 'behind', label: 'Behind the box', position: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[0] opacity-40' },
  { id: 'under', label: 'Under the box', position: 'bottom-[-50px] md:bottom-[-60px] left-1/2 -translate-x-1/2' },
  { id: 'next to', label: 'Next to the box', position: 'top-1/2 right-[-60px] md:right-[-80px] -translate-y-1/2' },
];

export default function GamePage() {
  const [currentChallenge, setCurrentChallenge] = useState(zones[0]);
  const [placedZoneId, setPlacedZoneId] = useState<string | null>(null);
  const [wrongZoneId, setWrongZoneId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    const randomIdx = Math.floor(Math.random() * zones.length);
    setCurrentChallenge(zones[randomIdx]);
  }, []);

  const handleZoneClick = (zoneId: string) => {
    if (zoneId === currentChallenge.id) {
      setPlacedZoneId(zoneId);
      setWrongZoneId(null);
      setScore(prev => prev + 1);
      toast({ 
        title: "Perfect!", 
        description: `You placed the mascot ${currentChallenge.id}!`, 
        className: "bg-secondary text-white border-none animate-pop" 
      });
      
      setTimeout(() => {
        const remainingZones = zones.filter(z => z.id !== currentChallenge.id);
        const next = remainingZones[Math.floor(Math.random() * remainingZones.length)];
        setCurrentChallenge(next);
        setPlacedZoneId(null);
      }, 1500);
    } else {
      setWrongZoneId(zoneId);
      toast({ 
        title: "Oops!", 
        description: `That's not ${currentChallenge.id}. Try again!`, 
        variant: "destructive",
        className: "animate-shake"
      });
      setTimeout(() => setWrongZoneId(null), 500);
    }
  };

  if (!hasMounted) return null;

  return (
    <div className="flex flex-col items-center justify-center space-y-8 md:space-y-12 animate-in fade-in duration-700 py-4 md:py-10">
      <div className="text-center space-y-4 max-w-xl w-full">
        <div className="flex justify-center gap-2 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 ${i < score % 5 ? 'bg-primary scale-125 shadow-sm' : 'bg-primary/20'}`} />
          ))}
        </div>
        <h1 className="text-3xl md:text-4xl font-black font-headline">The Preposition Lab</h1>
        <div className="p-4 md:p-6 bg-white rounded-[2rem] shadow-xl border-4 border-primary/20 animate-pop">
          <p className="text-xl md:text-2xl font-bold flex flex-wrap items-center justify-center gap-2 md:gap-3">
            Place the mascot <span className="text-secondary underline decoration-secondary/30 decoration-2 md:decoration-4 underline-offset-4 md:underline-offset-8 uppercase tracking-widest">{currentChallenge.id}</span> the box!
          </p>
        </div>
      </div>

      <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center mt-12 md:mt-20">
        {/* The Box */}
        <div className="relative w-32 h-32 md:w-48 md:h-48 bg-amber-700 rounded-2xl md:rounded-3xl border-4 border-amber-900 shadow-[0_12px_0_#451a03] md:shadow-[0_20px_0_#451a03] z-10 flex items-center justify-center overflow-hidden">
           <div className="w-full h-0.5 md:h-1 bg-amber-900 absolute top-1/2 -translate-y-1/2 opacity-20" />
           <div className="w-0.5 md:w-1 h-full bg-amber-900 absolute left-1/2 -translate-x-1/2 opacity-20" />
           {placedZoneId === 'inside' && (
             <Mascot className="z-20 w-12 h-12 md:w-20 md:h-20 animate-pop" size={80} />
           )}
        </div>

        {/* Interaction Zones */}
        {zones.map((zone) => (
          <button
            key={zone.id}
            onClick={() => handleZoneClick(zone.id)}
            className={cn(
              "absolute group transition-all duration-300",
              zone.position,
              wrongZoneId === zone.id && "animate-shake"
            )}
          >
            <div className={cn(
              "w-16 h-16 md:w-24 md:h-24 rounded-full border-2 md:border-4 border-dashed transition-all flex items-center justify-center",
              placedZoneId === zone.id 
                ? 'border-secondary scale-110 bg-secondary/10 rotate-12 z-20' 
                : wrongZoneId === zone.id
                ? 'border-destructive bg-destructive/10'
                : 'border-primary/20 hover:border-primary/60 hover:scale-105 hover:bg-white/80'
            )}>
               {placedZoneId === zone.id && zone.id !== 'inside' ? (
                 <Mascot className="z-20 w-12 h-12 md:w-20 md:h-20 animate-pop" size={80} />
               ) : (
                 <span className="text-[8px] md:text-[10px] font-black opacity-0 group-hover:opacity-100 uppercase text-primary transition-opacity">{zone.label}</span>
               )}
            </div>
            {placedZoneId === zone.id && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Sparkles className="text-secondary animate-bounce w-8 h-8 md:w-12 md:h-12" />
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="flex gap-4 pt-8 md:pt-4">
        <RippleButton variant="outline" onClick={() => { setScore(0); setPlacedZoneId(null); setWrongZoneId(null); }} className="rounded-2xl px-6 h-12">
          <RefreshCcw className="w-4 h-4 mr-2" />
          Reset Quest
        </RippleButton>
      </div>
      
      <p className="text-muted-foreground text-xs md:text-sm font-body italic text-center">Click on the magic circles to experiment with placement!</p>
    </div>
  );
}
