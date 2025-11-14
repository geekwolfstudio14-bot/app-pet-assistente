"use client";

import { useState, useEffect } from 'react';
import { Plus, DollarSign, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import Navbar from '@/components/custom/navbar';
import { getPets, getExpenses } from '@/lib/storage';
import { Pet, Expense } from '@/lib/types';

export default function FinancesPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPetId, setSelectedPetId] = useState<string>('all');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [stats, setStats] = useState({
    currentMonth: 0,
    lastMonth: 0,
    percentageChange: 0,
  });

  useEffect(() => {
    const loadedPets = getPets();
    setPets(loadedPets);
    loadExpenses();
  }, []);

  useEffect(() => {
    loadExpenses();
  }, [selectedPetId]);

  const loadExpenses = () => {
    let allExpenses = getExpenses();
    
    if (selectedPetId !== 'all') {
      allExpenses = allExpenses.filter(e => e.petId === selectedPetId);
    }

    setExpenses(allExpenses);

    // Calculate stats
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const currentMonthExpenses = allExpenses
      .filter(e => {
        const date = new Date(e.date);
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
      })
      .reduce((sum, e) => sum + e.amount, 0);

    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    
    const lastMonthExpenses = allExpenses
      .filter(e => {
        const date = new Date(e.date);
        return date.getMonth() === lastMonth && date.getFullYear() === lastMonthYear;
      })
      .reduce((sum, e) => sum + e.amount, 0);

    const percentageChange = lastMonthExpenses > 0
      ? ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100
      : 0;

    setStats({
      currentMonth: currentMonthExpenses,
      lastMonth: lastMonthExpenses,
      percentageChange,
    });
  };

  const categoryColors: Record<string, string> = {
    food: 'bg-orange-100 text-orange-700',
    health: 'bg-red-100 text-red-700',
    grooming: 'bg-blue-100 text-blue-700',
    toys: 'bg-purple-100 text-purple-700',
    other: 'bg-gray-100 text-gray-700',
  };

  const categoryLabels: Record<string, string> = {
    food: 'Alimentação',
    health: 'Saúde',
    grooming: 'Higiene',
    toys: 'Brinquedos',
    other: 'Outros',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Controle Financeiro
          </h1>
          <p className="text-lg text-gray-600">
            Acompanhe todos os gastos com seus pets
          </p>
        </div>

        {/* Pet Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filtrar por Pet
          </label>
          <select
            value={selectedPetId}
            onChange={(e) => setSelectedPetId(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">Todos os Pets</option>
            {pets.map((pet) => (
              <option key={pet.id} value={pet.id}>
                {pet.name}
              </option>
            ))}
          </select>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Mês Atual</p>
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              R$ {stats.currentMonth.toFixed(2)}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Mês Anterior</p>
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              R$ {stats.lastMonth.toFixed(2)}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Variação</p>
              {stats.percentageChange >= 0 ? (
                <TrendingUp className="w-5 h-5 text-red-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-green-600" />
              )}
            </div>
            <p className={`text-3xl font-bold ${stats.percentageChange >= 0 ? 'text-red-600' : 'text-green-600'}`}>
              {stats.percentageChange >= 0 ? '+' : ''}{stats.percentageChange.toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Expenses List */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Histórico de Gastos
            </h2>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
              <Plus className="w-5 h-5" />
              <span>Adicionar Gasto</span>
            </button>
          </div>

          {expenses.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500">
                Nenhum gasto registrado ainda
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {expenses.map((expense) => {
                const pet = pets.find(p => p.id === expense.petId);
                return (
                  <div
                    key={expense.id}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[expense.category]}`}>
                            {categoryLabels[expense.category]}
                          </span>
                          {pet && (
                            <span className="text-sm text-gray-500">
                              {pet.name}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-900 font-medium">{expense.description}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(expense.date).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-gray-900">
                          R$ {expense.amount.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
