"use client";

import { useState, useEffect } from 'react';
import { Plus, Heart, Pill, AlertCircle, CheckCircle, Calendar } from 'lucide-react';
import Navbar from '@/components/custom/navbar';
import AddHealthRecordDialog from '@/components/custom/add-health-record-dialog';
import { getPets, getHealthRecords, saveHealthRecord } from '@/lib/storage';
import { Pet, HealthRecord } from '@/lib/types';

export default function HealthPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPetId, setSelectedPetId] = useState<string>('');
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  useEffect(() => {
    const loadedPets = getPets();
    setPets(loadedPets);
    if (loadedPets.length > 0 && !selectedPetId) {
      setSelectedPetId(loadedPets[0].id);
    }
  }, []);

  useEffect(() => {
    if (selectedPetId) {
      loadRecords();
    }
  }, [selectedPetId]);

  const loadRecords = () => {
    const records = getHealthRecords().filter(r => r.petId === selectedPetId);
    setHealthRecords(records);
  };

  const selectedPet = pets.find(p => p.id === selectedPetId);

  const toggleResolved = (record: HealthRecord) => {
    const updated = {
      ...record,
      resolved: !record.resolved,
      resolvedDate: !record.resolved ? new Date().toISOString().split('T')[0] : undefined,
    };
    saveHealthRecord(updated);
    loadRecords();
  };

  const typeLabels = {
    disease: 'Doença',
    condition: 'Condição Crônica',
    injury: 'Lesão/Ferimento',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-rose-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent mb-2">
            Histórico de Saúde
          </h1>
          <p className="text-lg text-gray-600">
            Acompanhe doenças, tratamentos e medicamentos dos seus pets
          </p>
        </div>

        {pets.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border-2 border-gray-200 shadow-lg">
            <div className="w-20 h-20 bg-gradient-to-br from-red-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-10 h-10 text-red-400" />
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
                className="w-full sm:w-64 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                {pets.map((pet) => (
                  <option key={pet.id} value={pet.id}>
                    {pet.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Health Records */}
            <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Registros de {selectedPet?.name}
                </h2>
                <button
                  onClick={() => setIsAddDialogOpen(true)}
                  className="flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 text-white rounded-xl hover:shadow-xl transition-all shadow-lg font-medium"
                >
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
                      className={`p-5 border-2 rounded-2xl transition-all ${
                        record.resolved
                          ? 'border-green-200 bg-green-50'
                          : 'border-orange-200 bg-orange-50'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              record.resolved
                                ? 'bg-green-200 text-green-800'
                                : 'bg-orange-200 text-orange-800'
                            }`}>
                              {typeLabels[record.type]}
                            </span>
                            {record.resolved && (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            )}
                          </div>
                          <h3 className="font-bold text-gray-900 text-lg mb-2">
                            {record.name}
                          </h3>
                          <p className="text-gray-700 mb-3">{record.description}</p>
                          
                          {record.treatment && (
                            <div className="mb-3 p-3 bg-white/50 rounded-lg">
                              <p className="text-sm font-medium text-gray-700 mb-1">
                                Tratamento:
                              </p>
                              <p className="text-sm text-gray-600">{record.treatment}</p>
                            </div>
                          )}

                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>
                                Início: {new Date(record.diagnosisDate).toLocaleDateString('pt-BR')}
                              </span>
                            </div>
                            {record.resolved && record.resolvedDate && (
                              <div className="flex items-center space-x-1">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span>
                                  Curado: {new Date(record.resolvedDate).toLocaleDateString('pt-BR')}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleResolved(record)}
                        className={`w-full mt-3 px-4 py-2 rounded-lg font-medium transition-colors ${
                          record.resolved
                            ? 'bg-orange-200 hover:bg-orange-300 text-orange-800'
                            : 'bg-green-200 hover:bg-green-300 text-green-800'
                        }`}
                      >
                        {record.resolved ? 'Marcar como Ativo' : 'Marcar como Curado'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {/* Add Health Record Dialog */}
      {selectedPet && (
        <AddHealthRecordDialog
          petId={selectedPet.id}
          petName={selectedPet.name}
          isOpen={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
          onAdded={loadRecords}
        />
      )}
    </div>
  );
}
