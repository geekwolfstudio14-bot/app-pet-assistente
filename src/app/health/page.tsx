"use client";

import { useState, useEffect } from 'react';
import { Plus, Heart, Pill, AlertCircle } from 'lucide-react';
import Navbar from '@/components/custom/navbar';
import { getPets, getHealthRecords, saveHealthRecord } from '@/lib/storage';
import { Pet, HealthRecord } from '@/lib/types';

export default function HealthPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPetId, setSelectedPetId] = useState<string>('');
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);

  useEffect(() => {
    const loadedPets = getPets();
    setPets(loadedPets);
    if (loadedPets.length > 0 && !selectedPetId) {
      setSelectedPetId(loadedPets[0].id);
    }
  }, []);

  useEffect(() => {
    if (selectedPetId) {
      const records = getHealthRecords().filter(r => r.petId === selectedPetId);
      setHealthRecords(records);
    }
  }, [selectedPetId]);

  const selectedPet = pets.find(p => p.id === selectedPetId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Histórico de Saúde
          </h1>
          <p className="text-lg text-gray-600">
            Acompanhe doenças, tratamentos e medicamentos dos seus pets
          </p>
        </div>

        {pets.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhum pet cadastrado
            </h3>
            <p className="text-gray-500">
              Cadastre um pet primeiro para gerenciar seu histórico de saúde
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

            {/* Health Records */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Registros de {selectedPet?.name}
                </h2>
                <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
                  <Plus className="w-5 h-5" />
                  <span>Adicionar Registro</span>
                </button>
              </div>

              {healthRecords.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500">
                    Nenhum registro de saúde encontrado para este pet
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {healthRecords.map((record) => (
                    <div
                      key={record.id}
                      className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Pill className="w-5 h-5 text-blue-600" />
                            <h3 className="font-semibold text-gray-900">
                              {record.type === 'illness' ? 'Doença' : 'Medicamento'}
                            </h3>
                          </div>
                          <p className="text-gray-700 mb-2">{record.description}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(record.date).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
