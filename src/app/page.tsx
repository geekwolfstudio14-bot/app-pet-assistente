"use client";

import { useState, useEffect } from 'react';
import { Plus, PawPrint, Syringe, DollarSign, Sparkles, Stethoscope, ShoppingBag, MessageCircle, MapPin } from 'lucide-react';
import { Pet } from '@/lib/types';
import { getSupabasePets, getSupabaseVaccines, getSupabaseExpenses } from '@/lib/supabase-storage';
import AddPetDialog from '@/components/custom/add-pet-dialog';
import PetCard from '@/components/custom/pet-card';
import PetDetailsDialog from '@/components/custom/pet-details-dialog';
import Navbar from '@/components/custom/navbar';
import Link from 'next/link';

export default function HomePage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [stats, setStats] = useState({
    totalPets: 0,
    pendingVaccines: 0,
    monthlyExpenses: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const loadedPets = await getSupabasePets();
    setPets(loadedPets);

    // Calcular estatísticas
    const vaccines = await getSupabaseVaccines();
    const pendingVaccines = vaccines.filter(v => v.status === 'pending').length;

    const expenses = await getSupabaseExpenses();
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyExpenses = expenses
      .filter(e => {
        const expenseDate = new Date(e.date);
        return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
      })
      .reduce((sum, e) => sum + e.amount, 0);

    setStats({
      totalPets: loadedPets.length,
      pendingVaccines,
      monthlyExpenses,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent mb-3">
            Bem-vindo ao PetCare+
          </h1>
          <p className="text-lg text-gray-600">
            Cuidado inteligente e completo para seu melhor amigo 🐾
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-3xl p-6 border-2 border-pink-200 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-pink-700 font-medium mb-1">Total de Pets</p>
                <p className="text-4xl font-bold text-pink-600">{stats.totalPets}</p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg">
                <PawPrint className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-3xl p-6 border-2 border-purple-200 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-700 font-medium mb-1">Vacinas Pendentes</p>
                <p className="text-4xl font-bold text-purple-600">{stats.pendingVaccines}</p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Syringe className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-6 border-2 border-green-200 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700 font-medium mb-1">Gastos do Mês</p>
                <p className="text-4xl font-bold text-green-600">
                  R$ {stats.monthlyExpenses.toFixed(2)}
                </p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
                <DollarSign className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Pets Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Meus Pets
            </h2>
            <button
              onClick={() => setIsAddDialogOpen(true)}
              className="flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-2xl hover:shadow-xl transition-all shadow-lg font-medium"
            >
              <Plus className="w-5 h-5" />
              <span>Adicionar Pet</span>
            </button>
          </div>

          {pets.length === 0 ? (
            <div className="bg-gradient-to-br from-white to-purple-50 rounded-3xl p-12 text-center border-2 border-purple-100 shadow-lg">
              <div className="w-24 h-24 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <PawPrint className="w-12 h-12 text-purple-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Nenhum pet cadastrado
              </h3>
              <p className="text-gray-500 mb-6">
                Comece adicionando seu primeiro amiguinho para acompanhar sua saúde e bem-estar
              </p>
              <button
                onClick={() => setIsAddDialogOpen(true)}
                className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl hover:shadow-xl transition-all shadow-lg font-medium"
              >
                <Plus className="w-5 h-5" />
                <span>Adicionar Primeiro Pet</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pets.map((pet) => (
                <PetCard
                  key={pet.id}
                  pet={pet}
                  onClick={() => setSelectedPet(pet)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-br from-white to-purple-50 rounded-3xl p-6 border-2 border-purple-100 shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-purple-500" />
            <span>Ações Rápidas</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            <Link href="/health">
              <button className="w-full flex flex-col items-center space-y-3 p-5 rounded-2xl bg-gradient-to-br from-red-50 to-pink-50 hover:from-red-100 hover:to-pink-100 border-2 border-red-100 hover:border-red-200 transition-all hover:shadow-lg group">
                <div className="w-14 h-14 bg-gradient-to-br from-red-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Stethoscope className="w-7 h-7 text-white" />
                </div>
                <span className="text-sm font-bold text-gray-700">Saúde</span>
              </button>
            </Link>

            <Link href="/vaccines">
              <button className="w-full flex flex-col items-center space-y-3 p-5 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 border-2 border-blue-100 hover:border-blue-200 transition-all hover:shadow-lg group">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Syringe className="w-7 h-7 text-white" />
                </div>
                <span className="text-sm font-bold text-gray-700">Vacinas</span>
              </button>
            </Link>

            <Link href="/finances">
              <button className="w-full flex flex-col items-center space-y-3 p-5 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 border-2 border-green-100 hover:border-green-200 transition-all hover:shadow-lg group">
                <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <ShoppingBag className="w-7 h-7 text-white" />
                </div>
                <span className="text-sm font-bold text-gray-700">Gastos</span>
              </button>
            </Link>

            <Link href="/services">
              <button className="w-full flex flex-col items-center space-y-3 p-5 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 hover:from-orange-100 hover:to-amber-100 border-2 border-orange-100 hover:border-orange-200 transition-all hover:shadow-lg group">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <span className="text-sm font-bold text-gray-700">Serviços</span>
              </button>
            </Link>

            <Link href="/assistant">
              <button className="w-full flex flex-col items-center space-y-3 p-5 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 border-2 border-purple-100 hover:border-purple-200 transition-all hover:shadow-lg group">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <span className="text-sm font-bold text-gray-700">Assistente</span>
              </button>
            </Link>
          </div>
        </div>
      </main>

      {/* Add Pet Dialog */}
      <AddPetDialog
        isOpen={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
        onPetAdded={loadData}
      />

      {/* Pet Details Dialog */}
      {selectedPet && (
        <PetDetailsDialog
          pet={selectedPet}
          isOpen={!!selectedPet}
          onClose={() => setSelectedPet(null)}
          onUpdate={loadData}
        />
      )}
    </div>
  );
}
