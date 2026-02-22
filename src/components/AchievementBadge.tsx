import React from 'react';
import { Leaf, Droplets, Sun } from 'lucide-react';

export type BadgeType = 'leaf' | 'water' | 'sun';

interface AchievementBadgeProps {
  type: BadgeType;
  label: string;
  unlocked?: boolean;
}

export function AchievementBadge({ type, label, unlocked = false }: AchievementBadgeProps) {
  const getIcon = () => {
    switch (type) {
      case 'leaf': return <Leaf className="w-8 h-8 text-green-600" />;
      case 'water': return <Droplets className="w-8 h-8 text-blue-500" />;
      case 'sun': return <Sun className="w-8 h-8 text-yellow-500" />;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'leaf': return 'bg-green-100';
      case 'water': return 'bg-blue-100';
      case 'sun': return 'bg-yellow-100';
    }
  };

  return (
    <div className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-300 ${unlocked ? 'opacity-100 scale-100' : 'opacity-40 grayscale scale-95'}`}>
      <div className={`p-4 rounded-full ${getBgColor()} shadow-md border-2 border-white/50`}>
        {getIcon()}
      </div>
      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{label}</span>
    </div>
  );
}