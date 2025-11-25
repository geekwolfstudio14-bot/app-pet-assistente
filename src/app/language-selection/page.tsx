"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸', level: 'Intermediário' },
  { code: 'es', name: 'Español', flag: '🇪🇸', level: 'Básico' },
  { code: 'fr', name: 'Français', flag: '🇫🇷', level: 'Avançado' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪', level: 'Básico' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹', level: 'Intermediário' },
  { code: 'pt', name: 'Português', flag: '🇧🇷', level: 'Nativo' },
];

export default function LanguageSelection() {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  const handleSelectLanguage = (code: string) => {
    setSelectedLanguage(code);
    // Save to localStorage or Supabase
    localStorage.setItem('selectedLanguage', code);
    setTimeout(() => {
      router.push('/');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-green-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Selecionar Idioma</h1>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Qual idioma você quer aprender?
          </h2>
          <p className="text-gray-600">
            Escolha o idioma que deseja praticar e melhorar suas habilidades
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelectLanguage(lang.code)}
              className={`relative p-6 bg-white rounded-2xl shadow-lg border-2 transition-all hover:shadow-xl ${
                selectedLanguage === lang.code
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-green-300'
              }`}
            >
              {selectedLanguage === lang.code && (
                <div className="absolute top-4 right-4 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}

              <div className="flex items-center gap-4">
                <div className="text-4xl">{lang.flag}</div>
                <div className="text-left">
                  <h3 className="text-xl font-semibold text-gray-800">{lang.name}</h3>
                  <p className="text-sm text-gray-600">Nível: {lang.level}</p>
                </div>
              </div>

              {selectedLanguage === lang.code && (
                <div className="mt-4 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-500"></div>
                    Aplicando...
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Você pode alterar o idioma a qualquer momento nas configurações
          </p>
        </div>
      </div>
    </div>
  );
}