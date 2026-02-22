
"use client"

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AchievementBadge } from '@/components/AchievementBadge';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Trophy, TrendingUp, Calendar, Zap, Star, Swords } from 'lucide-react';

const progressData = [
  { day: 'Mon', quizzes: 2 },
  { day: 'Tue', quizzes: 5 },
  { day: 'Wed', quizzes: 3 },
  { day: 'Thu', quizzes: 7 },
  { day: 'Fri', quizzes: 4 },
  { day: 'Sat', quizzes: 1 },
  { day: 'Sun', quizzes: 2 },
];

const chartConfig: ChartConfig = {
  quizzes: {
    label: "Battles Won",
    color: "hsl(var(--primary))",
  },
};

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black font-headline text-foreground">Hero's Dashboard</h1>
          <p className="text-muted-foreground text-lg">Your quest to master prepositions continues! ⚔️</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-[2rem] shadow-lg border-2 border-primary/20">
          <div className="bg-yellow-400 p-2 rounded-full animate-pulse">
             <Star className="text-white fill-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-black text-muted-foreground uppercase tracking-tighter">Current XP</span>
            <span className="font-black text-primary text-xl">1,250 Points</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<Swords className="text-primary" />} 
          label="Total Battles" 
          value="24" 
          color="bg-primary/20"
        />
        <StatCard 
          icon={<Trophy className="text-secondary" />} 
          label="Best Streak" 
          value="12" 
          color="bg-secondary/20"
        />
        <StatCard 
          icon={<TrendingUp className="text-blue-500" />} 
          label="Win Rate" 
          value="85%" 
          color="bg-blue-100"
        />
        <StatCard 
          icon={<Zap className="text-orange-500" />} 
          label="Combo" 
          value="x5" 
          color="bg-orange-100"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 rounded-[2.5rem] border-4 border-white shadow-2xl bg-white/70 backdrop-blur-sm overflow-hidden">
          <CardHeader className="bg-primary/10 border-b border-primary/20 pb-6 p-8">
            <CardTitle className="font-headline text-2xl">Battle History</CardTitle>
            <CardDescription>Your training performance over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <BarChart data={progressData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 14, fontWeight: 'bold' }} 
                />
                <YAxis hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar 
                  dataKey="quizzes" 
                  fill="var(--color-quizzes)" 
                  radius={[12, 12, 0, 0]} 
                  animationDuration={1500}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="rounded-[2.5rem] border-4 border-white shadow-2xl bg-white/70 backdrop-blur-sm">
          <CardHeader className="bg-secondary/10 border-b border-secondary/20 pb-6 p-8">
            <CardTitle className="font-headline text-2xl">Loot Box</CardTitle>
            <CardDescription>Epic badges from your journeys</CardDescription>
          </CardHeader>
          <CardContent className="p-8 grid grid-cols-2 gap-6">
            <AchievementBadge type="leaf" label="Forest Kin" unlocked />
            <AchievementBadge type="water" label="Wave Rider" unlocked />
            <AchievementBadge type="sun" label="Fire Star" />
            <AchievementBadge type="leaf" label="Elder" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <Card className="rounded-[2rem] border-none shadow-xl bg-white/90 hover:scale-105 transition-all duration-300 group cursor-default">
      <CardContent className="flex items-center gap-5 p-7">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:rotate-12 ${color}`}>
          {React.cloneElement(icon as React.ReactElement, { className: 'w-7 h-7' })}
        </div>
        <div>
          <p className="text-xs font-black text-muted-foreground uppercase tracking-tighter">{label}</p>
          <p className="text-3xl font-black font-headline text-foreground">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
