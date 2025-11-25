// Sistema de armazenamento local para dados dos pets

import { Pet, Vaccine, HealthRecord, Medication, Expense, Photo } from './types';

// Pets
export const getPets = (): Pet[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('pets');
  return data ? JSON.parse(data) : [];
};

export const savePet = (pet: Pet): void => {
  const pets = getPets();
  const index = pets.findIndex(p => p.id === pet.id);
  if (index >= 0) {
    pets[index] = pet;
  } else {
    pets.push(pet);
  }
  localStorage.setItem('pets', JSON.stringify(pets));
};

export const deletePet = (petId: string): void => {
  const pets = getPets().filter(p => p.id !== petId);
  localStorage.setItem('pets', JSON.stringify(pets));
};

// Vacinas
export const getVaccines = (petId?: string): Vaccine[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('vaccines');
  const vaccines: Vaccine[] = data ? JSON.parse(data) : [];
  return petId ? vaccines.filter(v => v.petId === petId) : vaccines;
};

export const saveVaccine = (vaccine: Vaccine): void => {
  const vaccines = getVaccines();
  const index = vaccines.findIndex(v => v.id === vaccine.id);
  if (index >= 0) {
    vaccines[index] = vaccine;
  } else {
    vaccines.push(vaccine);
  }
  localStorage.setItem('vaccines', JSON.stringify(vaccines));
};

export const deleteVaccine = (vaccineId: string): void => {
  const vaccines = getVaccines().filter(v => v.id !== vaccineId);
  localStorage.setItem('vaccines', JSON.stringify(vaccines));
};

// Histórico de Saúde
export const getHealthRecords = (petId?: string): HealthRecord[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('healthRecords');
  const records: HealthRecord[] = data ? JSON.parse(data) : [];
  return petId ? records.filter(r => r.petId === petId) : records;
};

export const saveHealthRecord = (record: HealthRecord): void => {
  const records = getHealthRecords();
  const index = records.findIndex(r => r.id === record.id);
  if (index >= 0) {
    records[index] = record;
  } else {
    records.push(record);
  }
  localStorage.setItem('healthRecords', JSON.stringify(records));
};

export const deleteHealthRecord = (recordId: string): void => {
  const records = getHealthRecords().filter(r => r.id !== recordId);
  localStorage.setItem('healthRecords', JSON.stringify(records));
};

// Medicamentos
export const getMedications = (petId?: string): Medication[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('medications');
  const medications: Medication[] = data ? JSON.parse(data) : [];
  return petId ? medications.filter(m => m.petId === petId) : medications;
};

export const saveMedication = (medication: Medication): void => {
  const medications = getMedications();
  const index = medications.findIndex(m => m.id === medication.id);
  if (index >= 0) {
    medications[index] = medication;
  } else {
    medications.push(medication);
  }
  localStorage.setItem('medications', JSON.stringify(medications));
};

export const deleteMedication = (medicationId: string): void => {
  const medications = getMedications().filter(m => m.id !== medicationId);
  localStorage.setItem('medications', JSON.stringify(medications));
};

// Despesas
export const getExpenses = (petId?: string): Expense[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('expenses');
  const expenses: Expense[] = data ? JSON.parse(data) : [];
  return petId ? expenses.filter(e => e.petId === petId) : expenses;
};

export const saveExpense = (expense: Expense): void => {
  const expenses = getExpenses();
  const index = expenses.findIndex(e => e.id === expense.id);
  if (index >= 0) {
    expenses[index] = expense;
  } else {
    expenses.push(expense);
  }
  localStorage.setItem('expenses', JSON.stringify(expenses));
};

export const deleteExpense = (expenseId: string): void => {
  const expenses = getExpenses().filter(e => e.id !== expenseId);
  localStorage.setItem('expenses', JSON.stringify(expenses));
};

// Fotos
export const getPhotos = (petId?: string): Photo[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('photos');
  const photos: Photo[] = data ? JSON.parse(data) : [];
  return petId ? photos.filter(p => p.petId === petId) : photos;
};

export const savePhoto = (photo: Photo): void => {
  const photos = getPhotos();
  photos.push(photo);
  localStorage.setItem('photos', JSON.stringify(photos));
};

export const deletePhoto = (photoId: string): void => {
  const photos = getPhotos().filter(p => p.id !== photoId);
  localStorage.setItem('photos', JSON.stringify(photos));
};
