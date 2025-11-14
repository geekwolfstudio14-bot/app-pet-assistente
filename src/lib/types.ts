// Tipos do sistema de gestão de pets

export type PetAvatar = {
  species: string;
  color: string;
  icon: string;
};

export interface Pet {
  id: string;
  name: string;
  species: string; // Cachorro, Gato, etc
  breed: string;
  color: string;
  age: number;
  birthDate?: string;
  photo?: string;
  avatar?: PetAvatar; // Avatar personalizado
  xp?: number; // Pontos de experiência (gamificação)
  level?: number; // Nível do pet (gamificação)
  createdAt: string;
}

export interface Vaccine {
  id: string;
  petId: string;
  name: string;
  date: string;
  nextDate?: string;
  veterinarian?: string;
  status: 'completed' | 'pending';
  notes?: string;
}

export interface HealthRecord {
  id: string;
  petId: string;
  type: 'disease' | 'condition' | 'injury';
  name: string;
  diagnosisDate: string;
  description: string;
  treatment?: string;
  resolved: boolean;
  resolvedDate?: string;
}

export interface Medication {
  id: string;
  petId: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  prescribedBy?: string;
  notes?: string;
}

export interface Expense {
  id: string;
  petId: string;
  category: 'food' | 'vet' | 'grooming' | 'toys' | 'medication' | 'other';
  amount: number;
  description: string;
  date: string;
  notes?: string;
}

export interface Photo {
  id: string;
  petId: string;
  url: string;
  caption?: string;
  date: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  petId?: string;
}

export interface VetPlace {
  id: string;
  name: string;
  type: 'veterinary' | 'petshop';
  address: string;
  phone?: string;
  rating?: number;
  distance?: string;
  website?: string;
}
