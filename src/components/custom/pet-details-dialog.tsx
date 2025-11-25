"use client";

import { useState, useEffect } from 'react';
import { X, Upload, Award, Zap, AlertCircle, Camera, Dog, Cat, Bird, Rabbit, Fish } from 'lucide-react';
import { Pet } from '@/lib/types';
import { savePet, getVaccines, getHealthRecords } from '@/lib/storage';

interface PetDetailsDialogProps {
  pet: Pet;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export default function PetDetailsDialog({ pet, isOpen, onClose, onUpdate }: PetDetailsDialogProps) {
  const [editedPet, setEditedPet] = useState<Pet>(pet);
  const [pendingTasks, setPendingTasks] = useState<string[]>([]);

  useEffect(() => {
    setEditedPet(pet);
    
    // Calcular pendências
    const vaccines = getVaccines(pet.id);
    const pendingVaccines = vaccines.filter(v => v.status === 'pending');
    
    const healthRecords = getHealthRecords(pet.id);
    const unresolvedIssues = healthRecords.filter(h => !h.resolved);
    
    const tasks: string[] = [];
    if (pendingVaccines.length > 0) {
      tasks.push(`${pendingVaccines.length} vacina(s) pendente(s)`);
    }
    if (unresolvedIssues.length > 0) {
      tasks.push(`${unresolvedIssues.length} problema(s) de saúde ativo(s)`);
    }
    
    setPendingTasks(tasks);
  }, [pet]);

  if (!isOpen) return null;

  const level = editedPet.level || 1;
  const xp = editedPet.xp || 0;
  const xpForNextLevel = level * 100;
  const xpProgress = (xp / xpForNextLevel) * 100;

  const handleSave = () => {
    savePet(editedPet);
    onUpdate();
    onClose();
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditedPet({ ...editedPet, photo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const avatarIcons = [
    { icon: 'dog', label: 'Cachorro', Component: Dog },
    { icon: 'cat', label: 'Gato', Component: Cat },
    { icon: 'bird', label: 'Pássaro', Component: Bird },
    { icon: 'rabbit', label: 'Coelho', Component: Rabbit },
    { icon: 'fish', label: 'Peixe', Component: Fish },
  ];

  const avatarColors = [
    { color: '#F59E0B', label: 'Laranja' },
    { color: '#EF4444', label: 'Vermelho' },
    { color: '#3B82F6', label: 'Azul' },
    { color: '#10B981', label: 'Verde' },
    { color: '#8B5CF6', label: 'Roxo' },
    { color: '#EC4899', label: 'Rosa' },
    { color: '#6B7280', label: 'Cinza' },
    { color: '#F97316', label: 'Laranja Escuro' },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Detalhes do Pet</h2>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Foto do Pet */}
          <div className="flex flex-col items-center">
            <div className="relative">
              {editedPet.photo ? (
                <img
                  src={editedPet.photo}
                  alt={editedPet.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-purple-200"
                />
              ) : (
                <div
                  className="w-32 h-32 rounded-full flex items-center justify-center border-4 border-purple-200"
                  style={{ backgroundColor: editedPet.avatar?.color || '#F59E0B' }}
                >
                  {editedPet.avatar?.icon ? (
                    (() => {
                      const iconData = avatarIcons.find(i => i.icon === editedPet.avatar?.icon);
                      const Icon = iconData?.Component || Dog;
                      return <Icon className="w-16 h-16 text-white" />;
                    })()
                  ) : (
                    <span className="text-5xl font-bold text-white">
                      {editedPet.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
              )}
              <label className="absolute bottom-0 right-0 w-10 h-10 bg-purple-500 hover:bg-purple-600 rounded-full flex items-center justify-center cursor-pointer shadow-lg transition-colors">
                <Camera className="w-5 h-5 text-white" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-sm text-gray-500 mt-2">Clique na câmera para adicionar foto</p>
          </div>

          {/* Gamificação */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border-2 border-amber-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Award className="w-6 h-6 text-amber-600" />
                <span className="font-bold text-gray-900">Nível {level}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Zap className="w-5 h-5 text-amber-500" />
                <span className="text-sm font-bold text-amber-600">{xp} / {xpForNextLevel} XP</span>
              </div>
            </div>
            <div className="w-full bg-amber-200 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-500"
                style={{ width: `${xpProgress}%` }}
              />
            </div>
          </div>

          {/* Pendências */}
          {pendingTasks.length > 0 && (
            <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-4">
              <div className="flex items-start space-x-2">
                <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Pendências</h3>
                  <ul className="space-y-1">
                    {pendingTasks.map((task, index) => (
                      <li key={index} className="text-sm text-gray-700">• {task}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Informações Básicas */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900 text-lg">Informações Básicas</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
              <input
                type="text"
                value={editedPet.name}
                onChange={(e) => setEditedPet({ ...editedPet, name: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Espécie</label>
                <input
                  type="text"
                  value={editedPet.species}
                  onChange={(e) => setEditedPet({ ...editedPet, species: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Raça</label>
                <input
                  type="text"
                  value={editedPet.breed}
                  onChange={(e) => setEditedPet({ ...editedPet, breed: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cor</label>
                <input
                  type="text"
                  value={editedPet.color}
                  onChange={(e) => setEditedPet({ ...editedPet, color: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Idade (anos)</label>
                <input
                  type="number"
                  value={editedPet.age}
                  onChange={(e) => setEditedPet({ ...editedPet, age: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Avatar Personalizado */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900 text-lg">Avatar Personalizado</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ícone</label>
              <div className="grid grid-cols-5 gap-2">
                {avatarIcons.map(({ icon, label, Component }) => (
                  <button
                    key={icon}
                    onClick={() => setEditedPet({
                      ...editedPet,
                      avatar: { ...editedPet.avatar!, icon }
                    })}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      editedPet.avatar?.icon === icon
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                    title={label}
                  >
                    <Component className="w-6 h-6 mx-auto" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cor do Avatar</label>
              <div className="grid grid-cols-8 gap-2">
                {avatarColors.map(({ color, label }) => (
                  <button
                    key={color}
                    onClick={() => setEditedPet({
                      ...editedPet,
                      avatar: { ...editedPet.avatar!, color }
                    })}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      editedPet.avatar?.color === color
                        ? 'border-purple-500 scale-110'
                        : 'border-gray-200 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color }}
                    title={label}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Botões */}
          <div className="flex space-x-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-xl hover:shadow-xl transition-all font-medium"
            >
              Salvar Alterações
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
