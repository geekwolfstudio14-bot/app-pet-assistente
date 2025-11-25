"use client";

import { useState } from 'react';
import { X, Calendar, Syringe, User, FileText } from 'lucide-react';
import { Vaccine } from '@/lib/types';
import { saveVaccine } from '@/lib/storage';

interface AddVaccineDialogProps {
  petId: string;
  petName: string;
  isOpen: boolean;
  onClose: () => void;
  onAdded: () => void;
}

export default function AddVaccineDialog({
  petId,
  petName,
  isOpen,
  onClose,
  onAdded,
}: AddVaccineDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    date: new Date().toISOString().split('T')[0],
    nextDate: '',
    veterinarian: '',
    status: 'completed' as 'completed' | 'pending',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const vaccine: Vaccine = {
      id: Date.now().toString(),
      petId,
      ...formData,
    };

    saveVaccine(vaccine);
    onAdded();
    onClose();
    
    // Reset form
    setFormData({
      name: '',
      date: new Date().toISOString().split('T')[0],
      nextDate: '',
      veterinarian: '',
      status: 'completed',
      notes: '',
    });
  };

  // Vacinas comuns para sugestão
  const commonVaccines = [
    'V8 ou V10 (Múltipla)',
    'Antirrábica',
    'Giárdia',
    'Gripe Canina (Tosse dos Canis)',
    'Leishmaniose',
    'V3 ou V4 (Felina)',
    'FeLV (Leucemia Felina)',
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Adicionar Vacina</h2>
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
          {/* Nome da Vacina */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome da Vacina *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ex: V10, Antirrábica, V4 Felina"
              list="common-vaccines"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <datalist id="common-vaccines">
              {commonVaccines.map((vaccine) => (
                <option key={vaccine} value={vaccine} />
              ))}
            </datalist>
            <p className="text-xs text-gray-500 mt-1">
              Digite ou selecione uma vacina comum da lista
            </p>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status *
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, status: 'completed' })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  formData.status === 'completed'
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">✅</div>
                  <div className="font-medium text-gray-900">Aplicada</div>
                  <div className="text-xs text-gray-500">Já foi administrada</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, status: 'pending' })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  formData.status === 'pending'
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 hover:border-orange-300'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">⏰</div>
                  <div className="font-medium text-gray-900">Pendente</div>
                  <div className="text-xs text-gray-500">Agendada/A fazer</div>
                </div>
              </button>
            </div>
          </div>

          {/* Data */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {formData.status === 'completed' ? 'Data de Aplicação *' : 'Data Prevista *'}
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Próxima Dose */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data da Próxima Dose (se aplicável)
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={formData.nextDate}
                onChange={(e) => setFormData({ ...formData, nextDate: e.target.value })}
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Algumas vacinas precisam de reforço anual ou doses múltiplas
            </p>
          </div>

          {/* Veterinário */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Veterinário Responsável
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={formData.veterinarian}
                onChange={(e) => setFormData({ ...formData, veterinarian: e.target.value })}
                placeholder="Nome do veterinário ou clínica"
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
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
                placeholder="Reações, lote da vacina, observações importantes..."
                rows={3}
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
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
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 text-white rounded-xl hover:shadow-xl transition-all font-medium"
            >
              <div className="flex items-center justify-center space-x-2">
                <Syringe className="w-5 h-5" />
                <span>Adicionar Vacina</span>
              </div>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
