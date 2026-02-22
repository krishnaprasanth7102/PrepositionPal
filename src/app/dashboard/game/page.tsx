"use client"

import React, { useState } from 'react';
import { Mascot } from '@/components/Mascot';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { Sparkles, RefreshCcw } from 'lucide-react';
import { RippleButton } from '@/components/RippleButton';

const zones = [
  { id: 'on', label: 'On the box', position: 'top-[-60px] left-1/2 -translate-x-1/2' },
  { id: 'inside', label: 'Inside the box', position: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' },
  { id: 'behind', label: 'Behind the box', position: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[-1] opacity-50' },
  { id: 'under', label: 'Under the box', position: 'bottom-[-60px] left-1/2 -translate-x-1/2' },
  { id: 'nextto', label: 'Next to the box', position: 'top-1/2 right-[-80px] -translate-y-1/2' },
];

export default function GamePage() {
  const [currentChallenge, setCurrentChallenge] = useState(zones[Math.floor(Math.random() * zones.length)]);
  const [placedZoneId, setPlacedZoneId] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const handleZoneClick = (zoneId: string) => {
    if (zoneId === currentChallenge.id) {
      setPlacedZoneId(zoneId);
      setScore(score + 1);
      toast({ title: "Perfect!", description: `You placed the mascot ${currentChallenge.id}!`, className: "bg-secondary text-secondary-foreground border-none" });
      
      // Delay to show success then reset
      setTimeout(() => {
        const next = zones[Math.floor(Math.random() * zones.length)];
        setCurrentChallenge(next);
        setPlacedZoneId(null);
      }, 1500);
    } else {
      toast({ title: "Try again!", description: `That's not ${currentChallenge.id}.`, variant: "destructive" });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-12 animate-in fade-in duration-700 py-10">
      <div className="text-center space-y-4 max-w-xl">
        <div className="flex justify-center gap-2 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`w-4 h-4 rounded-full ${i < score % 5 ? 'bg-primary' : 'bg-primary/20'}`} />
          ))}
        </div>
        <h1 className="text-4xl font-black font-headline">Where is the Mascot?</h1>
        <div className="p-6 bg-white rounded-3xl shadow-xl border-4 border-primary/20">
          <p className="text-2xl font-bold flex items-center justify-center gap-3">
            Put the mascot <span className="text-primary underline decoration-primary/30 decoration-4 underline-offset-8 uppercase tracking-widest">{currentChallenge.id}</span> the box!
          </p>
        </div>
      </div>

      <div className="relative w-96 h-96 flex items-center justify-center mt-20">
        {/* The Box */}
        <div className="relative w-48 h-48 bg-amber-700 rounded-3xl border-4 border-amber-900 shadow-[0_20px_0_#451a03] z-10 flex items-center justify-center">
           <div className="w-full h-1 bg-amber-900 absolute top-1/2 -translate-y-1/2 opacity-20" />
           <div className="w-1 h-full bg-amber-900 absolute left-1/2 -translate-x-1/2 opacity-20" />
        </div>

        {/* Drop Zones / Interaction Zones */}
        {zones.map((zone) => (
          <button
            key={zone.id}
            onClick={() => handleZoneClick(zone.id)}
            className={`absolute ${zone.position} group transition-all`}
          >
            <div className={`w-24 h-24 rounded-full border-4 border-dashed transition-all flex items-center justify-center ${
              placedZoneId === zone.id 
                ? 'border-secondary scale-110 bg-secondary/20 rotate-12' 
                : 'border-primary/20 hover:border-primary/60 hover:scale-105 hover:bg-white/50'
            }`}>
               {placedZoneId === zone.id ? (
                 <Mascot size={80} className="z-20" />
               ) : (
                 <span className="text-[10px] font-black opacity-0 group-hover:opacity-100 uppercase text-primary transition-opacity">{zone.label}</span>
               )}
            </div>
            {placedZoneId === zone.id && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Sparkles className="text-secondary animate-bounce w-12 h-12" />
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="flex gap-4">
        <RippleButton variant="outline" onClick={() => setScore(0)} className="rounded-2xl px-6 h-12">
          <RefreshCcw className="w-4 h-4 mr-2" />
          Reset Score
        </RippleButton>
      </div>
      
      <p className="text-muted-foreground text-sm font-body italic">Click on the magic circles to place your pal!</p>
    </div>
  );
}