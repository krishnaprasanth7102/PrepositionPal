"use client"

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AchievementBadge } from '@/components/AchievementBadge';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Trophy, TrendingUp, Calendar, Zap, Star } from 'lucide-react';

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
    label: "Quizzes Attempted",
    color: "hsl(var(--primary))",
  },
};

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-headline">My Learning Path</h1>
          <p className="text-muted-foreground">You're doing amazing today! 🌈</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-sm border">
          <Star className="text-yellow-400 fill-yellow-400 w-5 h-5" />
          <span className="font-bold text-primary">1,250 Points</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          icon={<Trophy className="text-primary" />} 
          label="Total Quizzes" 
          value="24" 
          color="bg-primary/10"
        />
        <StatCard 
          icon={<TrendingUp className="text-accent" />} 
          label="Avg Accuracy" 
          value="85%" 
          color="bg-accent/10"
        />
        <StatCard 
          icon={<Zap className="text-yellow-500" />} 
          label="Daily Streak" 
          value="5 Days" 
          color="bg-yellow-100"
        />
        <StatCard 
          icon={<Calendar className="text-blue-500" />} 
          label="Last Activity" 
          value="Today" 
          color="bg-blue-100"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 rounded-[2rem] border-none shadow-xl bg-white/50 overflow-hidden">
          <CardHeader className="bg-primary/5 border-b border-primary/10 pb-6">
            <CardTitle className="font-headline">Activity Overview</CardTitle>
            <CardDescription>Your quiz attempts over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent className="pt-10">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                />
                <YAxis hide />
                <Bar 
                  dataKey="quizzes" 
                  fill="var(--color-quizzes)" 
                  radius={[10, 10, 0, 0]} 
                />
                <ChartTooltip content={<ChartTooltipContent />} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="rounded-[2rem] border-none shadow-xl bg-white/50">
          <CardHeader className="bg-secondary/5 border-b border-secondary/10 pb-6">
            <CardTitle className="font-headline">My Achievements</CardTitle>
            <CardDescription>Badges you've earned while learning</CardDescription>
          </CardHeader>
          <CardContent className="pt-6 grid grid-cols-2 gap-4">
            <AchievementBadge type="leaf" label="Beginner" unlocked />
            <AchievementBadge type="water" label="Practiced" unlocked />
            <AchievementBadge type="sun" label="Expert" />
            <AchievementBadge type="leaf" label="10-Day" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <Card className="rounded-3xl border-none shadow-lg bg-white/80 hover:scale-105 transition-transform group cursor-default">
      <CardContent className="flex items-center gap-4 p-6">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors group-hover:scale-110 ${color}`}>
          {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-bold font-headline">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
