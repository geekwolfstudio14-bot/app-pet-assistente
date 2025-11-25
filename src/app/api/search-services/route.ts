import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { location, type } = await request.json();

    // Usar Google Places API para buscar serviços reais
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    
    if (!apiKey) {
      // Retornar dados mockados se não houver API key
      return NextResponse.json({
        services: generateMockServices(type),
      });
    }

    // Primeiro, geocodificar a localização
    const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(location)}&key=${apiKey}`;
    const geocodeResponse = await fetch(geocodeUrl);
    const geocodeData = await geocodeResponse.json();

    if (geocodeData.status !== 'OK' || !geocodeData.results[0]) {
      return NextResponse.json({
        services: generateMockServices(type),
      });
    }

    const { lat, lng } = geocodeData.results[0].geometry.location;

    // Buscar lugares próximos
    const searchType = type === 'veterinarian' ? 'veterinary_care' : 'pet_store';
    const placesUrl = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=5000&type=${searchType}&key=${apiKey}`;
    
    const placesResponse = await fetch(placesUrl);
    const placesData = await placesResponse.json();

    if (placesData.status !== 'OK') {
      return NextResponse.json({
        services: generateMockServices(type),
      });
    }

    // Formatar resultados
    const services = placesData.results.slice(0, 10).map((place: any) => ({
      id: place.place_id,
      name: place.name,
      address: place.vicinity,
      rating: place.rating,
      isOpen: place.opening_hours?.open_now,
      type,
    }));

    return NextResponse.json({ services });
  } catch (error) {
    console.error('Erro ao buscar serviços:', error);
    return NextResponse.json({
      services: generateMockServices('veterinarian'),
    });
  }
}

// Função para gerar dados mockados quando API não está disponível
function generateMockServices(type: 'veterinarian' | 'petshop') {
  const veterinarians = [
    {
      id: '1',
      name: 'Clínica Veterinária PetCare',
      address: 'Rua das Flores, 123 - Centro',
      phone: '(11) 98765-4321',
      rating: 4.8,
      distance: '1.2 km',
      isOpen: true,
      type: 'veterinarian' as const,
    },
    {
      id: '2',
      name: 'Hospital Veterinário Animal Life',
      address: 'Av. Principal, 456 - Jardim América',
      phone: '(11) 91234-5678',
      rating: 4.9,
      distance: '2.5 km',
      isOpen: true,
      type: 'veterinarian' as const,
    },
    {
      id: '3',
      name: 'Vet Center 24h',
      address: 'Rua dos Animais, 789 - Vila Nova',
      phone: '(11) 99876-5432',
      rating: 4.7,
      distance: '3.8 km',
      isOpen: true,
      type: 'veterinarian' as const,
    },
  ];

  const petshops = [
    {
      id: '4',
      name: 'Pet Shop Amigo Fiel',
      address: 'Rua Comercial, 321 - Centro',
      phone: '(11) 97654-3210',
      rating: 4.6,
      distance: '0.8 km',
      isOpen: true,
      type: 'petshop' as const,
    },
    {
      id: '5',
      name: 'Mundo Pet',
      address: 'Av. dos Pets, 654 - Jardim Paulista',
      phone: '(11) 96543-2109',
      rating: 4.5,
      distance: '1.5 km',
      isOpen: false,
      type: 'petshop' as const,
    },
    {
      id: '6',
      name: 'Pet Mania',
      address: 'Rua do Comércio, 987 - Vila Mariana',
      phone: '(11) 95432-1098',
      rating: 4.8,
      distance: '2.2 km',
      isOpen: true,
      type: 'petshop' as const,
    },
  ];

  return type === 'veterinarian' ? veterinarians : petshops;
}
