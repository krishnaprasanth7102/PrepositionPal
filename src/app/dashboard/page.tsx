
"use client"

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AchievementBadge } from '@/components/AchievementBadge';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from 'recharts';
import { BookCheck, GraduationCap, Clock, Award, CheckCircle2, Layout } from 'lucide-react';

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
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Student Progress</h1>
          <p className="text-muted-foreground">Monitor your grammar mastery and quiz activity.</p>
        </div>
        <div className="flex items-center gap-3 bg-primary/5 px-4 py-2 rounded-lg border border-primary/20">
          <GraduationCap className="text-primary w-5 h-5" />
          <span className="font-semibold text-primary">Pre-Intermediate Level</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<BookCheck className="text-blue-600" />} 
          label="Quizzes Taken" 
          value="24" 
        />
        <StatCard 
          icon={<CheckCircle2 className="text-green-600" />} 
          label="Average Score" 
          value="88%" 
        />
        <StatCard 
          icon={<Clock className="text-amber-600" />} 
          label="Study Time" 
          value="12h" 
        />
        <StatCard 
          icon={<Award className="text-purple-600" />} 
          label="Certificates" 
          value="3" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Activity Overview</CardTitle>
            <CardDescription>Completed quizzes over the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                />
                <YAxis axisLine={false} tickLine={false} hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar 
                  dataKey="completed" 
                  fill="var(--color-completed)" 
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Achievements</CardTitle>
            <CardDescription>Milestones reached in your journey</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <AchievementBadge type="leaf" label="Beginner" unlocked />
            <AchievementBadge type="water" label="Explorer" unlocked />
            <AchievementBadge type="sun" label="Expert" />
            <AchievementBadge type="leaf" label="Consistent" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-6">
        <div className="p-3 bg-secondary rounded-lg">
          {icon}
        </div>
        <div>
          <p className="text-sm text-muted-foreground font-medium">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
