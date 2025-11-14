"use client";

import { useState, useEffect } from 'react';
import { Plus, Syringe, CheckCircle, Clock } from 'lucide-react';
import Navbar from '@/components/custom/navbar';
import { getPets, getVaccines } from '@/lib/storage';
import { Pet, Vaccine } from '@/lib/types';

export default function VaccinesPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPetId, setSelectedPetId] = useState<string>('');
  const [vaccines, setVaccines] = useState<Vaccine[]>([]);

  useEffect(() => {
    const loadedPets = getPets();
    setPets(loadedPets);
    if (loadedPets.length > 0 && !selectedPetId) {
      setSelectedPetId(loadedPets[0].id);
    }
  }, []);

  useEffect(() => {
    if (selectedPetId) {
      const petVaccines = getVaccines().filter(v => v.petId === selectedPetId);
      setVaccines(petVaccines);
    }
  }, [selectedPetId]);

  const selectedPet = pets.find(p => p.id === selectedPetId);
  const completedVaccines = vaccines.filter(v => v.status === 'completed');
  const pendingVaccines = vaccines.filter(v => v.status === 'pending');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Carteira de Vacinação
          </h1>
          <p className="text-lg text-gray-600">
            Controle completo das vacinas dos seus pets
          </p>
        </div>

        {pets.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Syringe className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhum pet cadastrado
            </h3>
            <p className="text-gray-500">
              Cadastre um pet primeiro para gerenciar suas vacinas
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

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Vacinas Aplicadas</p>
                    <p className="text-3xl font-bold text-green-600">{completedVaccines.length}</p>
                  </div>
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Vacinas Pendentes</p>
                    <p className="text-3xl font-bold text-orange-600">{pendingVaccines.length}</p>
                  </div>
                  <Clock className="w-12 h-12 text-orange-600" />
                </div>
              </div>
            </div>

            {/* Pending Vaccines */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Vacinas Pendentes
                </h2>
                <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
                  <Plus className="w-5 h-5" />
                  <span>Adicionar Vacina</span>
                </button>
              </div>

              {pendingVaccines.length === 0 ? (
                <p className="text-center text-gray-500 py-8">
                  Nenhuma vacina pendente
                </p>
              ) : (
                <div className="space-y-3">
                  {pendingVaccines.map((vaccine) => (
                    <div
                      key={vaccine.id}
                      className="p-4 border border-orange-200 bg-orange-50 rounded-lg"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{vaccine.name}</h3>
                          <p className="text-sm text-gray-600">
                            Previsto: {new Date(vaccine.date).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                        <Clock className="w-5 h-5 text-orange-600" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Completed Vaccines */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Histórico de Vacinas
              </h2>

              {completedVaccines.length === 0 ? (
                <p className="text-center text-gray-500 py-8">
                  Nenhuma vacina aplicada ainda
                </p>
              ) : (
                <div className="space-y-3">
                  {completedVaccines.map((vaccine) => (
                    <div
                      key={vaccine.id}
                      className="p-4 border border-green-200 bg-green-50 rounded-lg"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{vaccine.name}</h3>
                          <p className="text-sm text-gray-600">
                            Aplicada em: {new Date(vaccine.date).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                        <CheckCircle className="w-5 h-5 text-green-600" />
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
