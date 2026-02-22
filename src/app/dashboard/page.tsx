"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AchievementBadge } from '@/components/AchievementBadge';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Trophy, Star, Target, Zap, ChevronRight, Map as MapIcon, Gift } from 'lucide-react';
import Link from 'next/link';
import { RippleButton } from '@/components/RippleButton';
import { toast } from '@/hooks/use-toast';

const progressData = [
  { day: 'Mon', xp: 200 },
  { day: 'Tue', xp: 500 },
  { day: 'Wed', xp: 300 },
  { day: 'Thu', xp: 750 },
  { day: 'Fri', xp: 400 },
  { day: 'Sat', xp: 150 },
  { day: 'Sun', xp: 250 },
];

const chartConfig: ChartConfig = {
  xp: {
    label: "XP Earned",
    color: "hsl(var(--secondary))",
  },
};

export default function Dashboard() {
  const [hasClaimedXp, setHasClaimedXp] = useState(false);
  const [totalXp, setTotalXp] = useState(2450);

  const handleClaimXp = () => {
    if (!hasClaimedXp) {
      setHasClaimedXp(true);
      setTotalXp(prev => prev + 50);
      toast({
        title: "Daily Bonus!",
        description: "You've earned 50 bonus XP for checking in!",
        className: "bg-secondary text-white border-none"
      });
    }
  };

  return (
    <div className="space-y-6 md:space-y-8 max-w-7xl mx-auto animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-foreground tracking-tight">Welcome, Explorer!</h1>
          <p className="text-base md:text-lg text-muted-foreground font-medium">Your cozy learning journey continues.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-4 rounded-3xl shadow-sm border-2 border-primary/10 w-full md:w-auto">
          <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center shrink-0">
            <Trophy className="text-accent w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Total XP</p>
            <p className="text-xl font-black text-primary">{totalXp.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Interactive Quick Action */}
      {!hasClaimedXp && (
        <div className="bg-secondary/10 border-2 border-secondary/20 p-6 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-4 animate-pop">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-white">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-secondary text-lg">Daily Reward Ready!</p>
              <p className="text-sm text-muted-foreground">Claim your daily visit bonus to level up faster.</p>
            </div>
          </div>
          <RippleButton onClick={handleClaimXp} className="w-full md:w-auto px-8 rounded-xl h-12 text-base font-bold">
            Claim 50 XP
          </RippleButton>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard icon={<Star className="text-accent" />} label="Stars Found" value="1,240" color="bg-accent/10" />
        <StatCard icon={<Target className="text-secondary" />} label="Quest Accuracy" value="94%" color="bg-secondary/10" />
        <StatCard icon={<Zap className="text-orange-500" />} label="Energy" value="85/100" color="bg-orange-50" />
        <StatCard icon={<MapIcon className="text-primary" />} label="Zones Cleared" value="12" color="bg-primary/10" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <Card className="lg:col-span-2 game-card border-none overflow-hidden rounded-[2rem] md:rounded-[2.5rem]">
          <CardHeader className="bg-secondary/5 border-b border-secondary/10 p-6 md:p-8">
            <CardTitle className="flex items-center gap-2 text-xl md:text-2xl font-black">
              <Zap className="w-5 h-5 md:w-6 md:h-6 text-secondary" />
              Weekly XP Flow
            </CardTitle>
            <CardDescription className="text-sm md:text-base font-medium">Your progress through the Preposition realm</CardDescription>
          </CardHeader>
          <CardContent className="p-4 md:p-8">
            <div className="h-[250px] md:h-[300px] w-full">
              <ChartContainer config={chartConfig}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                    <XAxis 
                      dataKey="day" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12, fontWeight: 700 }}
                    />
                    <ChartTooltip 
                      cursor={{ fill: 'hsl(var(--secondary) / 0.05)' }}
                      content={<ChartTooltipContent hideLabel />} 
                    />
                    <Bar 
                      dataKey="xp" 
                      fill="hsl(var(--secondary))" 
                      radius={[8, 8, 0, 0]} 
                      barSize={30}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="game-card border-none rounded-[2rem] md:rounded-[2.5rem] flex flex-col">
          <CardHeader className="p-6 md:p-8">
            <CardTitle className="text-xl md:text-2xl font-black">Honor Badges</CardTitle>
            <CardDescription className="text-sm md:text-base font-medium">Collect these by completing quests!</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-2 md:gap-4 flex-1 p-4 md:p-8 pt-0">
            <AchievementBadge type="leaf" label="Beginner" unlocked />
            <AchievementBadge type="water" label="Streamer" unlocked />
            <AchievementBadge type="sun" label="Zenith" />
            <AchievementBadge type="leaf" label="Guardian" />
          </CardContent>
          <div className="p-6 md:p-8 pt-0">
             <Link href="/dashboard/game" className="flex items-center justify-center gap-2 w-full p-4 bg-primary text-primary-foreground font-black rounded-2xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
               Start Practice <ChevronRight className="w-5 h-5" />
             </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <div className="game-card p-4 md:p-6 flex items-center gap-4 md:gap-5 bg-white rounded-3xl group">
      <div className={`p-3 md:p-4 rounded-2xl ${color} shadow-inner shrink-0 transition-transform group-hover:scale-110 group-hover:rotate-6`}>
        {React.cloneElement(icon as React.ReactElement, { className: "w-5 h-5 md:w-6 md:h-6" })}
      </div>
      <div className="min-w-0">
        <p className="text-[9px] md:text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1 truncate">{label}</p>
        <p className="text-xl md:text-2xl font-black text-foreground truncate">{value}</p>
      </div>
    </div>
  );
}