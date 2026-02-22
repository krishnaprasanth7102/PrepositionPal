"use client"

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AchievementBadge } from '@/components/AchievementBadge';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, CartesianGrid } from 'recharts';
import { Trophy, Star, Target, Zap, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const progressData = [
  { day: 'Mon', completed: 2 },
  { day: 'Tue', completed: 5 },
  { day: 'Wed', completed: 3 },
  { day: 'Thu', completed: 7 },
  { day: 'Fri', completed: 4 },
  { day: 'Sat', completed: 1 },
  { day: 'Sun', completed: 2 },
];

const chartConfig: ChartConfig = {
  completed: {
    label: "Quizzes",
    color: "hsl(var(--primary))",
  },
};

export default function Dashboard() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-foreground">Welcome Back, Hero!</h1>
          <p className="text-lg text-muted-foreground">You're on a 4-day learning streak. Keep it up!</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border-2 border-primary/10">
          <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
            <Trophy className="text-accent w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Rank</p>
            <p className="text-xl font-black text-primary">Master Explorer</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Star className="text-yellow-500" />} label="Stars Earned" value="1,240" color="bg-yellow-50" />
        <StatCard icon={<Target className="text-red-500" />} label="Accuracy" value="94%" color="bg-red-50" />
        <StatCard icon={<Zap className="text-blue-500" />} label="Energy" value="85/100" color="bg-blue-50" />
        <StatCard icon={<Trophy className="text-purple-500" />} label="Quests" value="12 Done" color="bg-purple-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 game-card border-none overflow-hidden">
          <CardHeader className="bg-primary/5 border-b border-primary/10">
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Activity XP
            </CardTitle>
            <CardDescription>Daily quest completions this week</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12, fontWeight: 600 }}
                />
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Bar 
                  dataKey="completed" 
                  fill="hsl(var(--primary))" 
                  radius={[6, 6, 0, 0]} 
                  barSize={40}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="game-card border-none">
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>Unlock more by completing labs!</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <AchievementBadge type="leaf" label="Starter" unlocked />
            <AchievementBadge type="water" label="Flow" unlocked />
            <AchievementBadge type="sun" label="Expert" />
            <AchievementBadge type="leaf" label="Streak" />
          </CardContent>
          <div className="p-6 pt-0">
             <Link href="/dashboard/game" className="flex items-center justify-center gap-2 w-full p-3 bg-secondary/10 text-secondary font-bold rounded-xl hover:bg-secondary/20 transition-colors">
               Play More <ChevronRight className="w-4 h-4" />
             </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <div className="game-card p-6 flex items-center gap-4 bg-white">
      <div className={`p-4 rounded-2xl ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-muted-foreground font-bold uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-black text-foreground">{value}</p>
      </div>
    </div>
  );
}