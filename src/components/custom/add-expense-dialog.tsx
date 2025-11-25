"use client";

import { useState } from 'react';
import { X, DollarSign, Calendar, Tag, FileText, RefreshCw } from 'lucide-react';
import { Expense } from '@/lib/types';
import { saveExpense } from '@/lib/storage';

interface AddExpenseDialogProps {
  petId: string;
  petName: string;
  isOpen: boolean;
  onClose: () => void;
  onAdded: () => void;
}

export default function AddExpenseDialog({
  petId,
  petName,
  isOpen,
  onClose,
  onAdded,
}: AddExpenseDialogProps) {
  const [formData, setFormData] = useState({
    category: 'food' as 'food' | 'vet' | 'grooming' | 'toys' | 'medication' | 'other',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    notes: '',
    isRecurring: false,
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const expense: Expense = {
      id: Date.now().toString(),
      petId,
      category: formData.category,
      amount: parseFloat(formData.amount),
      description: formData.description,
      date: formData.date,
      notes: formData.notes,
    };

    saveExpense(expense);

    // Se for recorrente, criar registro para os próximos 11 meses
    if (formData.isRecurring) {
      for (let i = 1; i <= 11; i++) {
        const futureDate = new Date(formData.date);
        futureDate.setMonth(futureDate.getMonth() + i);
        
        const recurringExpense: Expense = {
          id: `${Date.now()}-${i}`,
          petId,
          category: formData.category,
          amount: parseFloat(formData.amount),
          description: `${formData.description} (Recorrente)`,
          date: futureDate.toISOString().split('T')[0],
          notes: `${formData.notes} - Gasto recorrente mensal`,
        };
        
        saveExpense(recurringExpense);
      }
    }

    onAdded();
    onClose();
    
    // Reset form
    setFormData({
      category: 'food',
      amount: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      notes: '',
      isRecurring: false,
    });
  };

  const categories = [
    { value: 'food', label: 'Alimentação', icon: '🍖', color: 'orange' },
    { value: 'vet', label: 'Veterinário', icon: '🏥', color: 'red' },
    { value: 'grooming', label: 'Higiene', icon: '🛁', color: 'blue' },
    { value: 'toys', label: 'Brinquedos', icon: '🎾', color: 'purple' },
    { value: 'medication', label: 'Medicamentos', icon: '💊', color: 'pink' },
    { value: 'other', label: 'Outros', icon: '📦', color: 'gray' },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Adicionar Gasto</h2>
              <p className="text-white/90 text-sm mt-1">Para {petName}</p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Categoria */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Categoria *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: cat.value as any })}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.category === cat.value
                      ? `border-${cat.color}-500 bg-${cat.color}-50`
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">{cat.icon}</div>
                    <div className="text-sm font-medium text-gray-900">{cat.label}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Descrição */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descrição *
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Ex: Ração Premium 15kg, Consulta veterinária, Banho e tosa"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          {/* Valor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Valor (R$) *
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0,00"
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Data */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data do Gasto *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Gasto Recorrente */}
          <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isRecurring}
                onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
                className="w-5 h-5 text-purple-600 border-2 border-purple-300 rounded focus:ring-2 focus:ring-purple-500 mt-0.5"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <RefreshCw className="w-5 h-5 text-purple-600" />
                  <span className="font-medium text-gray-900">
                    Gasto Recorrente Mensal
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Marque se este gasto se repete todos os meses (ex: ração, medicamento contínuo).
                  Será registrado automaticamente para os próximos 12 meses.
                </p>
              </div>
            </label>
          </div>

          {/* Observações */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Observações
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Informações adicionais sobre o gasto..."
                rows={3}
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              />
            </div>
          </div>

          {/* Botões */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white rounded-xl hover:shadow-xl transition-all font-medium"
            >
              Adicionar Gasto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
