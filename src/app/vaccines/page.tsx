"use client";

import { useState, useEffect } from 'react';
import { Plus, Syringe, CheckCircle, Clock, Calendar, User, FileText, Trash2 } from 'lucide-react';
import Navbar from '@/components/custom/navbar';
import AddVaccineDialog from '@/components/custom/add-vaccine-dialog';
import { getPets, getVaccines, deleteVaccine } from '@/lib/storage';
import { Pet, Vaccine } from '@/lib/types';

export default function VaccinesPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPetId, setSelectedPetId] = useState<string>('');
  const [vaccines, setVaccines] = useState<Vaccine[]>([]);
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
      loadVaccines();
    }
  }, [selectedPetId]);

  const loadVaccines = () => {
    const petVaccines = getVaccines().filter(v => v.petId === selectedPetId);
    setVaccines(petVaccines);
  };

  const selectedPet = pets.find(p => p.id === selectedPetId);
  const completedVaccines = vaccines.filter(v => v.status === 'completed');
  const pendingVaccines = vaccines.filter(v => v.status === 'pending');

  const handleDelete = (vaccineId: string) => {
    if (confirm('Deseja realmente excluir esta vacina?')) {
      deleteVaccine(vaccineId);
      loadVaccines();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent mb-2">
            Carteira de Vacinação
          </h1>
          <p className="text-lg text-gray-600">
            Controle completo das vacinas dos seus pets
          </p>
        </div>

        {pets.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border-2 border-gray-200 shadow-lg">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Syringe className="w-10 h-10 text-blue-400" />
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
                className="w-full sm:w-64 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-200 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-700 font-medium mb-1">Vacinas Aplicadas</p>
                    <p className="text-4xl font-bold text-green-600">{completedVaccines.length}</p>
                  </div>
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl p-6 border-2 border-orange-200 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-orange-700 font-medium mb-1">Vacinas Pendentes</p>
                    <p className="text-4xl font-bold text-orange-600">{pendingVaccines.length}</p>
                  </div>
                  <Clock className="w-12 h-12 text-orange-600" />
                </div>
              </div>
            </div>

            {/* Pending Vaccines */}
            <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-lg mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Vacinas Pendentes
                </h2>
                <button
                  onClick={() => setIsAddDialogOpen(true)}
                  className="flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 text-white rounded-xl hover:shadow-xl transition-all shadow-lg font-medium"
                >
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
                      className="p-5 border-2 border-orange-200 bg-orange-50 rounded-2xl"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 text-lg mb-2">{vaccine.name}</h3>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Calendar className="w-4 h-4" />
                              <span>
                                Previsto: {new Date(vaccine.date).toLocaleDateString('pt-BR')}
                              </span>
                            </div>
                            {vaccine.veterinarian && (
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <User className="w-4 h-4" />
                                <span>{vaccine.veterinarian}</span>
                              </div>
                            )}
                            {vaccine.notes && (
                              <div className="flex items-start space-x-2 text-sm text-gray-600">
                                <FileText className="w-4 h-4 mt-0.5" />
                                <span>{vaccine.notes}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => handleDelete(vaccine.id)}
                          className="ml-4 p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Completed Vaccines */}
            <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-lg">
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
                      className="p-5 border-2 border-green-200 bg-green-50 rounded-2xl"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 text-lg mb-2">{vaccine.name}</h3>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Calendar className="w-4 h-4" />
                              <span>
                                Aplicada em: {new Date(vaccine.date).toLocaleDateString('pt-BR')}
                              </span>
                            </div>
                            {vaccine.nextDate && (
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <Clock className="w-4 h-4" />
                                <span>
                                  Próxima dose: {new Date(vaccine.nextDate).toLocaleDateString('pt-BR')}
                                </span>
                              </div>
                            )}
                            {vaccine.veterinarian && (
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <User className="w-4 h-4" />
                                <span>{vaccine.veterinarian}</span>
                              </div>
                            )}
                            {vaccine.notes && (
                              <div className="flex items-start space-x-2 text-sm text-gray-600">
                                <FileText className="w-4 h-4 mt-0.5" />
                                <span>{vaccine.notes}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => handleDelete(vaccine.id)}
                          className="ml-4 p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {/* Add Vaccine Dialog */}
      {selectedPet && (
        <AddVaccineDialog
          petId={selectedPet.id}
          petName={selectedPet.name}
          isOpen={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
          onAdded={loadVaccines}
        />
      )}
    </div>
  );
}
