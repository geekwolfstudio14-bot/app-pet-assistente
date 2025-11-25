"use client";

import { useState } from 'react';
import { X, Calendar, FileText, CheckCircle } from 'lucide-react';
import { HealthRecord } from '@/lib/types';
import { saveHealthRecord } from '@/lib/storage';

interface AddHealthRecordDialogProps {
  petId: string;
  petName: string;
  isOpen: boolean;
  onClose: () => void;
  onAdded: () => void;
}

export default function AddHealthRecordDialog({
  petId,
  petName,
  isOpen,
  onClose,
  onAdded,
}: AddHealthRecordDialogProps) {
  const [formData, setFormData] = useState({
    type: 'disease' as 'disease' | 'condition' | 'injury',
    name: '',
    diagnosisDate: new Date().toISOString().split('T')[0],
    description: '',
    treatment: '',
    resolved: false,
    resolvedDate: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: HealthRecord = {
      id: Date.now().toString(),
      petId,
      ...formData,
    };

    saveHealthRecord(record);
    onAdded();
    onClose();
    
    // Reset form
    setFormData({
      type: 'disease',
      name: '',
      diagnosisDate: new Date().toISOString().split('T')[0],
      description: '',
      treatment: '',
      resolved: false,
      resolvedDate: '',
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Adicionar Registro de Saúde</h2>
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
          {/* Tipo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Registro
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            >
              <option value="disease">Doença</option>
              <option value="condition">Condição Crônica</option>
              <option value="injury">Lesão/Ferimento</option>
            </select>
          </div>

          {/* Nome */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome da Doença/Condição *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ex: Gripe canina, Otite, Fratura na pata"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            />
          </div>

          {/* Data de Diagnóstico */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data de Início/Diagnóstico *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={formData.diagnosisDate}
                onChange={(e) => setFormData({ ...formData, diagnosisDate: e.target.value })}
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Descrição */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descrição/Sintomas *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Descreva os sintomas, como foi diagnosticado, etc."
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
              required
            />
          </div>

          {/* Tratamento */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tratamento Prescrito
            </label>
            <textarea
              value={formData.treatment}
              onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
              placeholder="Medicamentos, procedimentos, cuidados especiais..."
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Status de Resolução */}
          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.resolved}
                onChange={(e) => setFormData({
                  ...formData,
                  resolved: e.target.checked,
                  resolvedDate: e.target.checked ? new Date().toISOString().split('T')[0] : '',
                })}
                className="w-5 h-5 text-green-600 border-2 border-green-300 rounded focus:ring-2 focus:ring-green-500"
              />
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-medium text-gray-900">
                  Marcar como curado/resolvido
                </span>
              </div>
            </label>

            {formData.resolved && (
              <div className="mt-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data de Cura/Resolução
                </label>
                <input
                  type="date"
                  value={formData.resolvedDate}
                  onChange={(e) => setFormData({ ...formData, resolvedDate: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            )}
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
              className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 text-white rounded-xl hover:shadow-xl transition-all font-medium"
            >
              Adicionar Registro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
