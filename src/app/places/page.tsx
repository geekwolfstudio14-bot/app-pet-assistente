"use client";

import { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Star, Search, Navigation } from 'lucide-react';
import Navbar from '@/components/custom/navbar';

interface Place {
  id: string;
  name: string;
  type: 'petshop' | 'veterinary';
  address: string;
  phone?: string;
  rating?: number;
  distance?: string;
  isOpen?: boolean;
}

export default function PlacesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'petshop' | 'veterinary'>('all');
  const [places, setPlaces] = useState<Place[]>([]);

  // Dados de exemplo (substituir por integração real com Google Places API)
  const mockPlaces: Place[] = [
    {
      id: '1',
      name: 'PetShop Central',
      type: 'petshop',
      address: 'Rua das Flores, 123 - Centro',
      phone: '(11) 98765-4321',
      rating: 4.5,
      distance: '1.2 km',
      isOpen: true,
    },
    {
      id: '2',
      name: 'Clínica Veterinária Vida Animal',
      type: 'veterinary',
      address: 'Av. Principal, 456 - Jardim',
      phone: '(11) 3456-7890',
      rating: 4.8,
      distance: '2.5 km',
      isOpen: true,
    },
    {
      id: '3',
      name: 'Pet Care Shop',
      type: 'petshop',
      address: 'Rua do Comércio, 789 - Vila Nova',
      phone: '(11) 91234-5678',
      rating: 4.2,
      distance: '3.1 km',
      isOpen: false,
    },
  ];

  useEffect(() => {
    // Filtrar lugares
    let filtered = mockPlaces;

    if (selectedType !== 'all') {
      filtered = filtered.filter(p => p.type === selectedType);
    }

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setPlaces(filtered);
  }, [searchTerm, selectedType]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Locais Próximos
          </h1>
          <p className="text-lg text-gray-600">
            Encontre petshops e veterinários perto de você
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nome ou endereço..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as any)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos</option>
              <option value="petshop">Petshops</option>
              <option value="veterinary">Veterinários</option>
            </select>

            {/* Location Button */}
            <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
              <Navigation className="w-5 h-5" />
              <span className="hidden sm:inline">Usar Localização</span>
            </button>
          </div>
        </div>

        {/* Places List */}
        <div className="space-y-4">
          {places.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Nenhum local encontrado
              </h3>
              <p className="text-gray-500">
                Tente ajustar os filtros ou buscar por outro termo
              </p>
            </div>
          ) : (
            places.map((place) => (
              <div
                key={place.id}
                className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {place.name}
                        </h3>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                            place.type === 'veterinary'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {place.type === 'veterinary' ? 'Veterinário' : 'Petshop'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{place.address}</span>
                      </div>

                      {place.phone && (
                        <div className="flex items-center space-x-2 text-gray-600">
                          <Phone className="w-4 h-4" />
                          <a
                            href={`tel:${place.phone}`}
                            className="text-sm hover:text-blue-600 transition-colors"
                          >
                            {place.phone}
                          </a>
                        </div>
                      )}

                      <div className="flex items-center space-x-4">
                        {place.rating && (
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            <span className="text-sm font-medium text-gray-700">
                              {place.rating}
                            </span>
                          </div>
                        )}

                        {place.distance && (
                          <span className="text-sm text-gray-500">
                            {place.distance}
                          </span>
                        )}

                        {place.isOpen !== undefined && (
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span
                              className={`text-sm font-medium ${
                                place.isOpen ? 'text-green-600' : 'text-red-600'
                              }`}
                            >
                              {place.isOpen ? 'Aberto' : 'Fechado'}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col gap-2">
                    <button className="flex-1 sm:flex-none px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium">
                      Ver no Mapa
                    </button>
                    <button className="flex-1 sm:flex-none px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                      Ligar
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Dica:</strong> Os resultados são baseados na sua localização atual. Ative a localização para ver estabelecimentos mais próximos de você.
          </p>
        </div>
      </main>
    </div>
  );
}
