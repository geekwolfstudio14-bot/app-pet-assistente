"use client";

import { Pet } from '@/lib/types';
import { Calendar, Palette, Award, Zap, Dog, Cat, Bird, Rabbit, Fish } from 'lucide-react';

interface PetCardProps {
  pet: Pet;
  onClick: () => void;
}

export default function PetCard({ pet, onClick }: PetCardProps) {
  const level = pet.level || 1;
  const xp = pet.xp || 0;
  const xpForNextLevel = level * 100;
  const xpProgress = (xp / xpForNextLevel) * 100;

  const getIconComponent = (iconName: string, className: string) => {
    const icons: { [key: string]: any } = {
      dog: Dog,
      cat: Cat,
      bird: Bird,
      rabbit: Rabbit,
      fish: Fish,
    };
    const Icon = icons[iconName] || Dog;
    return <Icon className={className} />;
  };

  return (
    <div
      onClick={onClick}
      className="bg-gradient-to-br from-white to-purple-50 rounded-3xl p-6 border-2 border-purple-100 hover:border-purple-300 hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-200/30 to-purple-200/30 rounded-full blur-3xl -z-0" />
      
      <div className="relative z-10">
        {/* Pet Avatar & Info */}
        <div className="flex items-start space-x-4 mb-4">
          <div 
            className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg"
            style={{ backgroundColor: pet.avatar?.color || '#F59E0B' }}
          >
            {pet.avatar?.icon ? (
              getIconComponent(pet.avatar.icon, "w-8 h-8 text-white")
            ) : (
              <span className="text-2xl font-bold text-white">
                {pet.name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-gray-900 truncate group-hover:text-purple-600 transition-colors">
              {pet.name}
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              {pet.species} • {pet.breed}
            </p>
          </div>

          {/* Level Badge */}
          <div className="flex flex-col items-center bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl px-3 py-2 shadow-md">
            <Award className="w-4 h-4 text-white mb-1" />
            <span className="text-xs font-bold text-white">Nv {level}</span>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-1">
              <Zap className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-medium text-gray-600">Experiência</span>
            </div>
            <span className="text-xs font-bold text-purple-600">{xp} / {xpForNextLevel} XP</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-500"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
        </div>

        {/* Pet Details */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm text-gray-600 bg-white/50 rounded-lg px-3 py-2">
            <Calendar className="w-4 h-4 text-purple-400" />
            <span className="font-medium">{pet.age} {pet.age === 1 ? 'ano' : 'anos'}</span>
          </div>

          <div className="flex items-center space-x-2 text-sm text-gray-600 bg-white/50 rounded-lg px-3 py-2">
            <Palette className="w-4 h-4 text-pink-400" />
            <span className="font-medium">{pet.color}</span>
          </div>
        </div>

        {/* Action Hint */}
        <div className="mt-4 pt-4 border-t border-purple-100">
          <p className="text-xs text-gray-400 group-hover:text-purple-500 transition-colors text-center font-medium">
            Toque para ver detalhes →
          </p>
        </div>
      </div>
    </div>
  );
}
