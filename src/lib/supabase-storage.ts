// Funções para interagir com o Supabase
import { supabase } from './supabase';
import { Pet, Vaccine, HealthRecord, Medication, Expense } from './types';

// ========== PETS ==========
export const getSupabasePets = async (): Promise<Pet[]> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from('pets')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Erro ao buscar pets:', error);
    return [];
  }

  return data.map(pet => ({
    id: pet.id,
    name: pet.name,
    species: pet.species,
    breed: pet.breed,
    birthDate: pet.birth_date,
    weight: pet.weight,
    photoUrl: pet.photo_url || undefined,
    points: pet.points,
    level: pet.level,
  }));
};

export const saveSupabasePet = async (pet: Pet): Promise<boolean> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;

  const petData = {
    id: pet.id,
    user_id: user.id,
    name: pet.name,
    species: pet.species,
    breed: pet.breed,
    birth_date: pet.birthDate,
    weight: pet.weight,
    photo_url: pet.photoUrl || null,
    points: pet.points,
    level: pet.level,
    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase
    .from('pets')
    .upsert(petData);

  if (error) {
    console.error('Erro ao salvar pet:', error);
    return false;
  }

  return true;
};

export const deleteSupabasePet = async (petId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('pets')
    .delete()
    .eq('id', petId);

  if (error) {
    console.error('Erro ao deletar pet:', error);
    return false;
  }

  return true;
};

// ========== VACINAS ==========
export const getSupabaseVaccines = async (petId?: string): Promise<Vaccine[]> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  let query = supabase
    .from('vaccines')
    .select('*')
    .eq('user_id', user.id);

  if (petId) {
    query = query.eq('pet_id', petId);
  }

  const { data, error } = await query.order('date', { ascending: false });

  if (error) {
    console.error('Erro ao buscar vacinas:', error);
    return [];
  }

  return data.map(vaccine => ({
    id: vaccine.id,
    petId: vaccine.pet_id,
    name: vaccine.name,
    date: vaccine.date,
    nextDate: vaccine.next_date || undefined,
    veterinarian: vaccine.veterinarian,
    notes: vaccine.notes || undefined,
    status: vaccine.status as 'completed' | 'pending' | 'overdue',
  }));
};

export const saveSupabaseVaccine = async (vaccine: Vaccine): Promise<boolean> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;

  const vaccineData = {
    id: vaccine.id,
    user_id: user.id,
    pet_id: vaccine.petId,
    name: vaccine.name,
    date: vaccine.date,
    next_date: vaccine.nextDate || null,
    veterinarian: vaccine.veterinarian,
    notes: vaccine.notes || null,
    status: vaccine.status,
  };

  const { error } = await supabase
    .from('vaccines')
    .upsert(vaccineData);

  if (error) {
    console.error('Erro ao salvar vacina:', error);
    return false;
  }

  return true;
};

export const deleteSupabaseVaccine = async (vaccineId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('vaccines')
    .delete()
    .eq('id', vaccineId);

  if (error) {
    console.error('Erro ao deletar vacina:', error);
    return false;
  }

  return true;
};

// ========== REGISTROS DE SAÚDE ==========
export const getSupabaseHealthRecords = async (petId?: string): Promise<HealthRecord[]> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  let query = supabase
    .from('health_records')
    .select('*')
    .eq('user_id', user.id);

  if (petId) {
    query = query.eq('pet_id', petId);
  }

  const { data, error } = await query.order('date', { ascending: false });

  if (error) {
    console.error('Erro ao buscar registros de saúde:', error);
    return [];
  }

  return data.map(record => ({
    id: record.id,
    petId: record.pet_id,
    type: record.type,
    title: record.title,
    description: record.description,
    date: record.date,
    endDate: record.end_date || undefined,
    veterinarian: record.veterinarian || undefined,
    isResolved: record.is_resolved,
  }));
};

export const saveSupabaseHealthRecord = async (record: HealthRecord): Promise<boolean> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;

  const recordData = {
    id: record.id,
    user_id: user.id,
    pet_id: record.petId,
    type: record.type,
    title: record.title,
    description: record.description,
    date: record.date,
    end_date: record.endDate || null,
    veterinarian: record.veterinarian || null,
    is_resolved: record.isResolved,
  };

  const { error } = await supabase
    .from('health_records')
    .upsert(recordData);

  if (error) {
    console.error('Erro ao salvar registro de saúde:', error);
    return false;
  }

  return true;
};

export const deleteSupabaseHealthRecord = async (recordId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('health_records')
    .delete()
    .eq('id', recordId);

  if (error) {
    console.error('Erro ao deletar registro de saúde:', error);
    return false;
  }

  return true;
};

// ========== MEDICAMENTOS ==========
export const getSupabaseMedications = async (petId?: string): Promise<Medication[]> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  let query = supabase
    .from('medications')
    .select('*')
    .eq('user_id', user.id);

  if (petId) {
    query = query.eq('pet_id', petId);
  }

  const { data, error } = await query.order('start_date', { ascending: false });

  if (error) {
    console.error('Erro ao buscar medicamentos:', error);
    return [];
  }

  return data.map(med => ({
    id: med.id,
    petId: med.pet_id,
    name: med.name,
    dosage: med.dosage,
    frequency: med.frequency,
    startDate: med.start_date,
    endDate: med.end_date || undefined,
    notes: med.notes || undefined,
  }));
};

export const saveSupabaseMedication = async (medication: Medication): Promise<boolean> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;

  const medicationData = {
    id: medication.id,
    user_id: user.id,
    pet_id: medication.petId,
    name: medication.name,
    dosage: medication.dosage,
    frequency: medication.frequency,
    start_date: medication.startDate,
    end_date: medication.endDate || null,
    notes: medication.notes || null,
  };

  const { error } = await supabase
    .from('medications')
    .upsert(medicationData);

  if (error) {
    console.error('Erro ao salvar medicamento:', error);
    return false;
  }

  return true;
};

export const deleteSupabaseMedication = async (medicationId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('medications')
    .delete()
    .eq('id', medicationId);

  if (error) {
    console.error('Erro ao deletar medicamento:', error);
    return false;
  }

  return true;
};

// ========== DESPESAS ==========
export const getSupabaseExpenses = async (petId?: string): Promise<Expense[]> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  let query = supabase
    .from('expenses')
    .select('*')
    .eq('user_id', user.id);

  if (petId) {
    query = query.eq('pet_id', petId);
  }

  const { data, error } = await query.order('date', { ascending: false });

  if (error) {
    console.error('Erro ao buscar despesas:', error);
    return [];
  }

  return data.map(expense => ({
    id: expense.id,
    petId: expense.pet_id || undefined,
    category: expense.category,
    description: expense.description,
    amount: expense.amount,
    date: expense.date,
    isRecurring: expense.is_recurring,
    recurrenceDay: expense.recurrence_day || undefined,
  }));
};

export const saveSupabaseExpense = async (expense: Expense): Promise<boolean> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;

  const expenseData = {
    id: expense.id,
    user_id: user.id,
    pet_id: expense.petId || null,
    category: expense.category,
    description: expense.description,
    amount: expense.amount,
    date: expense.date,
    is_recurring: expense.isRecurring,
    recurrence_day: expense.recurrenceDay || null,
  };

  const { error } = await supabase
    .from('expenses')
    .upsert(expenseData);

  if (error) {
    console.error('Erro ao salvar despesa:', error);
    return false;
  }

  return true;
};

export const deleteSupabaseExpense = async (expenseId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('expenses')
    .delete()
    .eq('id', expenseId);

  if (error) {
    console.error('Erro ao deletar despesa:', error);
    return false;
  }

  return true;
};
