"use client";

import { useState, useEffect } from 'react';
import { Plus, DollarSign, TrendingUp, TrendingDown, Calendar, Trash2 } from 'lucide-react';
import Navbar from '@/components/custom/navbar';
import AddExpenseDialog from '@/components/custom/add-expense-dialog';
import { getPets, getExpenses, deleteExpense } from '@/lib/storage';
import { Pet, Expense } from '@/lib/types';

export default function FinancesPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPetId, setSelectedPetId] = useState<string>('all');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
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

    // Ordenar por data (mais recente primeiro)
    allExpenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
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

  const handleDelete = (expenseId: string) => {
    if (confirm('Deseja realmente excluir este gasto?')) {
      deleteExpense(expenseId);
      loadExpenses();
    }
  };

  const categoryColors: Record<string, string> = {
    food: 'bg-orange-100 text-orange-700 border-orange-200',
    vet: 'bg-red-100 text-red-700 border-red-200',
    grooming: 'bg-blue-100 text-blue-700 border-blue-200',
    toys: 'bg-purple-100 text-purple-700 border-purple-200',
    medication: 'bg-pink-100 text-pink-700 border-pink-200',
    other: 'bg-gray-100 text-gray-700 border-gray-200',
  };

  const categoryLabels: Record<string, string> = {
    food: 'Alimentação',
    vet: 'Veterinário',
    grooming: 'Higiene',
    toys: 'Brinquedos',
    medication: 'Medicamentos',
    other: 'Outros',
  };

  // Calcular gastos por categoria para o gráfico
  const categoryTotals = expenses
    .filter(e => {
      const date = new Date(e.date);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    })
    .reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<string, number>);

  const maxCategoryTotal = Math.max(...Object.values(categoryTotals), 1);

  const selectedPet = pets.find(p => p.id === selectedPetId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent mb-2">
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
            className="w-full sm:w-64 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
          <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-6 border-2 border-green-200 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-green-700 font-medium">Mês Atual</p>
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-4xl font-bold text-green-600">
              R$ {stats.currentMonth.toFixed(2)}
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl p-6 border-2 border-blue-200 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-blue-700 font-medium">Mês Anterior</p>
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-4xl font-bold text-blue-600">
              R$ {stats.lastMonth.toFixed(2)}
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-6 border-2 border-purple-200 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-purple-700 font-medium">Variação</p>
              {stats.percentageChange >= 0 ? (
                <TrendingUp className="w-6 h-6 text-red-600" />
              ) : (
                <TrendingDown className="w-6 h-6 text-green-600" />
              )}
            </div>
            <p className={`text-4xl font-bold ${stats.percentageChange >= 0 ? 'text-red-600' : 'text-green-600'}`}>
              {stats.percentageChange >= 0 ? '+' : ''}{stats.percentageChange.toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Gráfico de Gastos por Categoria */}
        <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-lg mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Gastos por Categoria (Mês Atual)
          </h2>
          
          {Object.keys(categoryTotals).length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              Nenhum gasto registrado este mês
            </p>
          ) : (
            <div className="space-y-4">
              {Object.entries(categoryTotals).map(([category, total]) => {
                const percentage = (total / maxCategoryTotal) * 100;
                return (
                  <div key={category}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[category]}`}>
                        {categoryLabels[category]}
                      </span>
                      <span className="text-lg font-bold text-gray-900">
                        R$ {total.toFixed(2)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          category === 'food' ? 'bg-gradient-to-r from-orange-400 to-orange-500' :
                          category === 'vet' ? 'bg-gradient-to-r from-red-400 to-red-500' :
                          category === 'grooming' ? 'bg-gradient-to-r from-blue-400 to-blue-500' :
                          category === 'toys' ? 'bg-gradient-to-r from-purple-400 to-purple-500' :
                          category === 'medication' ? 'bg-gradient-to-r from-pink-400 to-pink-500' :
                          'bg-gradient-to-r from-gray-400 to-gray-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Expenses List */}
        <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Histórico de Gastos
            </h2>
            <button
              onClick={() => setIsAddDialogOpen(true)}
              disabled={pets.length === 0}
              className="flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white rounded-xl hover:shadow-xl transition-all shadow-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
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
                    className={`p-5 border-2 rounded-2xl hover:shadow-md transition-all ${categoryColors[expense.category]}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${categoryColors[expense.category]}`}>
                            {categoryLabels[expense.category]}
                          </span>
                          {pet && (
                            <span className="text-sm text-gray-600 font-medium">
                              {pet.name}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-900 font-bold text-lg mb-1">{expense.description}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {new Date(expense.date).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                        {expense.notes && (
                          <p className="text-sm text-gray-600 mt-2">{expense.notes}</p>
                        )}
                      </div>
                      <div className="flex items-center space-x-3 ml-4">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-gray-900">
                            R$ {expense.amount.toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDelete(expense.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Add Expense Dialog */}
      {selectedPet && selectedPetId !== 'all' && (
        <AddExpenseDialog
          petId={selectedPet.id}
          petName={selectedPet.name}
          isOpen={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
          onAdded={loadExpenses}
        />
      )}

      {selectedPetId === 'all' && pets.length > 0 && (
        <AddExpenseDialog
          petId={pets[0].id}
          petName={pets[0].name}
          isOpen={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
          onAdded={loadExpenses}
        />
      )}
    </div>
  );
}
