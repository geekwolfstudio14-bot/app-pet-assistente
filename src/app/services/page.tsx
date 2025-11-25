"use client";

import { useState } from 'react';
import { Search, MapPin, Phone, Navigation, Star, Clock } from 'lucide-react';
import Navbar from '@/components/custom/navbar';

interface Service {
  id: string;
  name: string;
  address: string;
  phone?: string;
  rating?: number;
  distance?: string;
  isOpen?: boolean;
  type: 'veterinarian' | 'petshop';
}

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<'veterinarian' | 'petshop'>('veterinarian');
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [useLocation, setUseLocation] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim() && !useLocation) {
      alert('Digite um endereço, CEP ou bairro para buscar');
      return;
    }

    setLoading(true);
    try {
      let location = searchQuery;

      // Se usar localização do dispositivo
      if (useLocation) {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });
        location = `${position.coords.latitude},${position.coords.longitude}`;
      }

      const response = await fetch('/api/search-services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location,
          type: searchType,
        }),
      });

      const data = await response.json();
      setServices(data.services || []);
    } catch (error) {
      console.error('Erro ao buscar serviços:', error);
      alert('Erro ao buscar serviços. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent mb-3">
            Encontre Serviços
          </h1>
          <p className="text-lg text-gray-600">
            Veterinários e Pet Shops perto de você
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-purple-100 mb-8">
          {/* Type Selector */}
          <div className="flex gap-2 mb-4 bg-gray-100 rounded-2xl p-1">
            <button
              onClick={() => setSearchType('veterinarian')}
              className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                searchType === 'veterinarian'
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Veterinários
            </button>
            <button
              onClick={() => setSearchType('petshop')}
              className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                searchType === 'petshop'
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Pet Shops
            </button>
          </div>

          {/* Search Input */}
          <div className="flex gap-3 mb-4">
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Digite endereço, CEP ou bairro"
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none"
                disabled={useLocation}
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl hover:shadow-xl transition-all disabled:opacity-50 font-semibold"
            >
              {loading ? 'Buscando...' : <Search className="w-5 h-5" />}
            </button>
          </div>

          {/* Use Location Toggle */}
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={useLocation}
              onChange={(e) => {
                setUseLocation(e.target.checked);
                if (e.target.checked) setSearchQuery('');
              }}
              className="w-5 h-5 rounded border-gray-300 text-purple-500 focus:ring-purple-500"
            />
            <span className="text-sm text-gray-700 flex items-center space-x-2">
              <Navigation className="w-4 h-4" />
              <span>Usar minha localização atual</span>
            </span>
          </label>
        </div>

        {/* Results */}
        {services.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {services.length} {searchType === 'veterinarian' ? 'Veterinários' : 'Pet Shops'} encontrados
            </h2>
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-100 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {service.name}
                    </h3>
                    {service.rating && (
                      <div className="flex items-center space-x-1 text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-semibold">{service.rating.toFixed(1)}</span>
                      </div>
                    )}
                  </div>
                  {service.isOpen !== undefined && (
                    <div className={`flex items-center space-x-1 px-3 py-1 rounded-full ${
                      service.isOpen ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      <Clock className="w-4 h-4" />
                      <span className="text-xs font-semibold">
                        {service.isOpen ? 'Aberto' : 'Fechado'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-2 text-gray-600">
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{service.address}</span>
                  </div>
                  {service.phone && (
                    <div className="flex items-center space-x-2">
                      <Phone className="w-5 h-5 flex-shrink-0" />
                      <a
                        href={`tel:${service.phone}`}
                        className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                      >
                        {service.phone}
                      </a>
                    </div>
                  )}
                  {service.distance && (
                    <div className="text-sm text-gray-500">
                      📍 {service.distance}
                    </div>
                  )}
                </div>

                <div className="flex gap-3 mt-4">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(service.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:shadow-lg transition-all text-center font-semibold text-sm"
                  >
                    Ver no Mapa
                  </a>
                  {service.phone && (
                    <a
                      href={`tel:${service.phone}`}
                      className="flex-1 py-2 px-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-all text-center font-semibold text-sm"
                    >
                      Ligar
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && services.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center shadow-lg border-2 border-purple-100">
            <div className="w-24 h-24 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-purple-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Busque serviços próximos
            </h3>
            <p className="text-gray-500">
              Digite um endereço ou use sua localização para encontrar veterinários e pet shops
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
