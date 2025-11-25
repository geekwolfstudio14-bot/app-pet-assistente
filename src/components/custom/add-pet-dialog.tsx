"use client";

import { useState } from 'react';
import { X, Plus, Dog, Cat, Bird, Rabbit, Fish } from 'lucide-react';
import { Pet } from '@/lib/types';
import { saveSupabasePet } from '@/lib/supabase-storage';

interface AddPetDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onPetAdded: () => void;
}

const petAvatars = [
  { species: 'Cachorro', icon: 'dog', colors: ['#F59E0B', '#EF4444', '#8B5CF6', '#6B7280', '#FFFFFF'] },
  { species: 'Gato', icon: 'cat', colors: ['#F97316', '#6B7280', '#FFFFFF', '#000000', '#F59E0B'] },
  { species: 'Pássaro', icon: 'bird', colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'] },
  { species: 'Coelho', icon: 'rabbit', colors: ['#FFFFFF', '#6B7280', '#F59E0B', '#8B5CF6', '#F97316'] },
  { species: 'Peixe', icon: 'fish', colors: ['#3B82F6', '#F59E0B', '#EF4444', '#10B981', '#8B5CF6'] },
];

export default function AddPetDialog({ isOpen, onClose, onPetAdded }: AddPetDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    birthDate: '',
    weight: '',
  });
  const [selectedAvatar, setSelectedAvatar] = useState({ icon: 'dog', color: '#F59E0B' });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const newPet: Pet = {
      id: crypto.randomUUID(),
      name: formData.name,
      species: formData.species,
      breed: formData.breed,
      birthDate: formData.birthDate,
      weight: parseFloat(formData.weight),
      photoUrl: undefined,
      points: 0,
      level: 1,
    };

    const success = await saveSupabasePet(newPet);
    
    if (success) {
      onPetAdded();
      onClose();
      
      // Reset form
      setFormData({
        name: '',
        species: '',
        breed: '',
        birthDate: '',
        weight: '',
      });
      setSelectedAvatar({ icon: 'dog', color: '#F59E0B' });
    } else {
      alert('Erro ao adicionar pet. Tente novamente.');
    }
    
    setLoading(false);
  };

  const currentAvatarOptions = petAvatars.find(p => p.species === formData.species);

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
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-purple-100 bg-gradient-to-r from-pink-50 to-purple-50">
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Adicionar Novo Pet
            </h2>
            <p className="text-sm text-gray-500 mt-1">Preencha os dados do seu amiguinho</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Avatar Preview */}
          <div className="flex flex-col items-center space-y-3 p-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl">
            <div 
              className="w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110"
              style={{ backgroundColor: selectedAvatar.color }}
            >
              {getIconComponent(selectedAvatar.icon, "w-10 h-10 text-white")}
            </div>
            <p className="text-sm font-medium text-gray-600">Avatar do Pet</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nome do Pet *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border-2 border-purple-100 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
              placeholder="Ex: Rex, Mimi, Bob..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Espécie *
            </label>
            <select
              required
              value={formData.species}
              onChange={(e) => {
                setFormData({ ...formData, species: e.target.value });
                const avatar = petAvatars.find(p => p.species === e.target.value);
                if (avatar) {
                  setSelectedAvatar({ icon: avatar.icon, color: avatar.colors[0] });
                }
              }}
              className="w-full px-4 py-3 border-2 border-purple-100 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
            >
              <option value="">Selecione...</option>
              {petAvatars.map(pet => (
                <option key={pet.species} value={pet.species}>{pet.species}</option>
              ))}
              <option value="Hamster">Hamster</option>
              <option value="Réptil">Réptil</option>
              <option value="Outro">Outro</option>
            </select>
          </div>

          {/* Avatar Color Selection */}
          {currentAvatarOptions && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Escolha a cor do avatar
              </label>
              <div className="flex space-x-3">
                {currentAvatarOptions.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedAvatar({ ...selectedAvatar, color })}
                    className={`w-12 h-12 rounded-full transition-all hover:scale-110 ${
                      selectedAvatar.color === color ? 'ring-4 ring-purple-400 ring-offset-2' : ''
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Raça *
            </label>
            <input
              type="text"
              required
              value={formData.breed}
              onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
              className="w-full px-4 py-3 border-2 border-purple-100 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
              placeholder="Ex: Labrador, Persa, SRD..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Peso (kg) *
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.1"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                className="w-full px-4 py-3 border-2 border-purple-100 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
                placeholder="0.0"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nascimento *
              </label>
              <input
                type="date"
                required
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                className="w-full px-4 py-3 border-2 border-purple-100 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-all font-medium"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl font-medium disabled:opacity-50"
            >
              <Plus className="w-5 h-5" />
              <span>{loading ? 'Salvando...' : 'Adicionar'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
