"use client"

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlayCircle } from 'lucide-react';

const videos = [
  {
    title: "Prepositions of Place",
    description: "In, On, Under, Behind - Learn with examples!",
    id: "xy8v_2X_XoQ",
    duration: "4:20"
  },
  {
    title: "On vs. In",
    description: "Master the most common prepositions easily.",
    id: "nI0R1vLpTqg",
    duration: "3:45"
  },
  {
    title: "Prepositions Song",
    description: "A fun way to memorize prepositions.",
    id: "yzD-W_M7XAg",
    duration: "2:15"
  },
  {
    title: "Moving Prepositions",
    description: "Through, across, and along.",
    id: "fV-F-oA9NfM",
    duration: "5:10"
  }
];

export default function VideosPage() {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-black font-headline text-foreground">Fun Learning Library</h1>
        <p className="text-lg text-muted-foreground mt-2">Watch and learn with these magic preposition videos!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {videos.map((video, idx) => (
          <div key={idx} className="animate-float" style={{ animationDelay: `${idx * 0.2}s` }}>
            <Card className="wood-card text-white p-0 overflow-hidden rounded-[2rem] border-4 border-[#7f5539] hover:scale-105 transition-transform duration-300">
              <div className="aspect-video relative bg-black/20 flex items-center justify-center group cursor-pointer">
                <img 
                  src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`} 
                  alt={video.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-4 bg-white/20 backdrop-blur-md rounded-full">
                    <PlayCircle className="w-16 h-16 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 bg-black/60 px-2 py-1 rounded text-xs font-bold">
                  {video.duration}
                </div>
              </div>
              <CardHeader className="p-6">
                <CardTitle className="text-2xl font-black text-white drop-shadow-md tracking-wide">
                  {video.title}
                </CardTitle>
                <CardDescription className="text-[#f1f1f1] font-medium italic">
                  {video.description}
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}