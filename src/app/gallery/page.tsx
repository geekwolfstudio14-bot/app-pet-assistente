"use client";

import { useState, useEffect } from 'react';
import { Plus, Image as ImageIcon, Trash2 } from 'lucide-react';
import Navbar from '@/components/custom/navbar';
import { getPets } from '@/lib/storage';
import { Pet } from '@/lib/types';

export default function GalleryPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPetId, setSelectedPetId] = useState<string>('');

  useEffect(() => {
    const loadedPets = getPets();
    setPets(loadedPets);
    if (loadedPets.length > 0 && !selectedPetId) {
      setSelectedPetId(loadedPets[0].id);
    }
  }, []);

  const selectedPet = pets.find(p => p.id === selectedPetId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Galeria de Fotos
          </h1>
          <p className="text-lg text-gray-600">
            Guarde os melhores momentos dos seus pets
          </p>
        </div>

        {pets.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhum pet cadastrado
            </h3>
            <p className="text-gray-500">
              Cadastre um pet primeiro para adicionar fotos
            </p>
          </div>
        ) : (
          <>
            {/* Pet Selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Selecione o Pet
              </label>
              <select
                value={selectedPetId}
                onChange={(e) => setSelectedPetId(e.target.value)}
                className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {pets.map((pet) => (
                  <option key={pet.id} value={pet.id}>
                    {pet.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Gallery */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Fotos de {selectedPet?.name}
                </h2>
                <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
                  <Plus className="w-5 h-5" />
                  <span>Adicionar Foto</span>
                </button>
              </div>

              {/* Empty State */}
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ImageIcon className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Nenhuma foto adicionada
                </h3>
                <p className="text-gray-500 mb-6">
                  Comece adicionando fotos especiais do seu pet
                </p>
                <button className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
                  <Plus className="w-5 h-5" />
                  <span>Adicionar Primeira Foto</span>
                </button>
              </div>

              {/* Grid de fotos (será implementado quando houver upload) */}
              {/* <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {photos.map((photo) => (
                  <div key={photo.id} className="relative group">
                    <img
                      src={photo.url}
                      alt={photo.description}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <button className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div> */}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
