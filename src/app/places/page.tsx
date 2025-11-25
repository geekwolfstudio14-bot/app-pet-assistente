"use client";

import { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Star, Search, Navigation, Filter } from 'lucide-react';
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
  services?: string[];
}

export default function PlacesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'petshop' | 'veterinary'>('all');
  const [places, setPlaces] = useState<Place[]>([]);
  const [allPlaces, setAllPlaces] = useState<Place[]>([]);

  // Base de dados expandida de estabelecimentos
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
      services: ['Banho e Tosa', 'Ração', 'Acessórios', 'Brinquedos'],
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
      services: ['Consultas', 'Cirurgias', 'Exames', 'Internação', 'Emergência 24h'],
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
      services: ['Banho e Tosa', 'Ração Premium', 'Pet Shop'],
    },
    {
      id: '4',
      name: 'Hospital Veterinário São Francisco',
      type: 'veterinary',
      address: 'Av. São João, 1500 - Centro',
      phone: '(11) 3333-4444',
      rating: 4.9,
      distance: '1.8 km',
      isOpen: true,
      services: ['Emergência 24h', 'UTI', 'Cirurgias Complexas', 'Oncologia'],
    },
    {
      id: '5',
      name: 'Mundo Pet',
      type: 'petshop',
      address: 'Rua das Palmeiras, 234 - Jardim Botânico',
      phone: '(11) 99999-8888',
      rating: 4.6,
      distance: '2.0 km',
      isOpen: true,
      services: ['Ração', 'Medicamentos', 'Acessórios', 'Delivery'],
    },
    {
      id: '6',
      name: 'Clínica Veterinária Bichos & Cia',
      type: 'veterinary',
      address: 'Rua dos Animais, 567 - Vila Mariana',
      phone: '(11) 2222-3333',
      rating: 4.7,
      distance: '3.5 km',
      isOpen: true,
      services: ['Consultas', 'Vacinas', 'Castração', 'Dentista'],
    },
    {
      id: '7',
      name: 'PetShop Amigo Fiel',
      type: 'petshop',
      address: 'Av. Paulista, 890 - Bela Vista',
      phone: '(11) 97777-6666',
      rating: 4.4,
      distance: '4.2 km',
      isOpen: false,
      services: ['Banho e Tosa', 'Day Care', 'Hotel'],
    },
    {
      id: '8',
      name: 'Veterinária Pet Saúde',
      type: 'veterinary',
      address: 'Rua da Saúde, 321 - Saúde',
      phone: '(11) 3555-7777',
      rating: 4.5,
      distance: '2.8 km',
      isOpen: true,
      services: ['Consultas', 'Exames Laboratoriais', 'Raio-X', 'Ultrassom'],
    },
    {
      id: '9',
      name: 'Mega Pet Store',
      type: 'petshop',
      address: 'Shopping Center, Loja 45 - Centro',
      phone: '(11) 98888-9999',
      rating: 4.3,
      distance: '1.5 km',
      isOpen: true,
      services: ['Ração', 'Acessórios', 'Brinquedos', 'Aquarismo'],
    },
    {
      id: '10',
      name: 'Clínica Veterinária Animal Care',
      type: 'veterinary',
      address: 'Rua dos Veterinários, 678 - Moema',
      phone: '(11) 3444-5555',
      rating: 4.6,
      distance: '3.8 km',
      isOpen: true,
      services: ['Consultas', 'Fisioterapia', 'Acupuntura', 'Homeopatia'],
    },
  ];

  useEffect(() => {
    setAllPlaces(mockPlaces);
    filterPlaces(mockPlaces, searchTerm, selectedType);
  }, []);

  useEffect(() => {
    filterPlaces(allPlaces, searchTerm, selectedType);
  }, [searchTerm, selectedType]);

  const filterPlaces = (placesToFilter: Place[], search: string, type: string) => {
    let filtered = [...placesToFilter];

    // Filtrar por tipo
    if (type !== 'all') {
      filtered = filtered.filter(p => p.type === type);
    }

    // Filtrar por busca
    if (search.trim()) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.address.toLowerCase().includes(searchLower) ||
        p.services?.some(s => s.toLowerCase().includes(searchLower))
      );
    }

    // Ordenar por distância
    filtered.sort((a, b) => {
      const distA = parseFloat(a.distance?.replace(' km', '') || '999');
      const distB = parseFloat(b.distance?.replace(' km', '') || '999');
      return distA - distB;
    });

    setPlaces(filtered);
  };

  const handleSearch = (value: string) => {
    setSearchTerm(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
            Encontre Serviços
          </h1>
          <p className="text-lg text-gray-600">
            Petshops e veterinários perto de você
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-lg mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Buscar por nome, endereço ou serviço..."
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Type Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as any)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">Todos</option>
                <option value="petshop">Petshops</option>
                <option value="veterinary">Veterinários</option>
              </select>
            </div>

            {/* Location Button */}
            <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-xl hover:shadow-xl transition-all">
              <Navigation className="w-5 h-5" />
              <span className="hidden sm:inline">Usar Localização</span>
            </button>
          </div>

          {/* Results count */}
          <div className="mt-4 pt-4 border-t-2 border-gray-100">
            <p className="text-sm text-gray-600">
              <strong>{places.length}</strong> {places.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
              {searchTerm && ` para "${searchTerm}"`}
            </p>
          </div>
        </div>

        {/* Places List */}
        <div className="space-y-4">
          {places.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border-2 border-gray-200 shadow-lg">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-10 h-10 text-purple-400" />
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
                className="bg-white rounded-3xl p-6 border-2 border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {place.name}
                        </h3>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                            place.type === 'veterinary'
                              ? 'bg-red-100 text-red-700 border-2 border-red-200'
                              : 'bg-blue-100 text-blue-700 border-2 border-blue-200'
                          }`}
                        >
                          {place.type === 'veterinary' ? '🏥 Veterinário' : '🛒 Petshop'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{place.address}</span>
                      </div>

                      {place.phone && (
                        <div className="flex items-center space-x-2 text-gray-600">
                          <Phone className="w-4 h-4" />
                          <a
                            href={`tel:${place.phone}`}
                            className="text-sm hover:text-purple-600 transition-colors font-medium"
                          >
                            {place.phone}
                          </a>
                        </div>
                      )}

                      <div className="flex items-center space-x-4">
                        {place.rating && (
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            <span className="text-sm font-bold text-gray-700">
                              {place.rating}
                            </span>
                          </div>
                        )}

                        {place.distance && (
                          <span className="text-sm text-gray-500 font-medium">
                            📍 {place.distance}
                          </span>
                        )}

                        {place.isOpen !== undefined && (
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span
                              className={`text-sm font-bold ${
                                place.isOpen ? 'text-green-600' : 'text-red-600'
                              }`}
                            >
                              {place.isOpen ? 'Aberto agora' : 'Fechado'}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Services */}
                    {place.services && place.services.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs font-medium text-gray-500 mb-2">Serviços:</p>
                        <div className="flex flex-wrap gap-2">
                          {place.services.map((service, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium border border-purple-200"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex sm:flex-col gap-2">
                    <button className="flex-1 sm:flex-none px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all text-sm font-medium">
                      Ver no Mapa
                    </button>
                    <button className="flex-1 sm:flex-none px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium">
                      Ligar
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-2xl">
          <p className="text-sm text-blue-800">
            <strong>💡 Dica:</strong> Use a busca para encontrar serviços específicos como "banho e tosa", "emergência 24h", "castração", etc. Os resultados são ordenados por distância!
          </p>
        </div>
      </main>
    </div>
  );
}
