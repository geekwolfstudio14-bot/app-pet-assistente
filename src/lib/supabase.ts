import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos do banco de dados
export type Database = {
  public: {
    Tables: {
      pets: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          species: string;
          breed: string;
          birth_date: string;
          weight: number;
          photo_url: string | null;
          points: number;
          level: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['pets']['Row'], 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['pets']['Insert']>;
      };
      vaccines: {
        Row: {
          id: string;
          user_id: string;
          pet_id: string;
          name: string;
          date: string;
          next_date: string | null;
          veterinarian: string;
          notes: string | null;
          status: 'completed' | 'pending' | 'overdue';
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['vaccines']['Row'], 'created_at'>;
        Update: Partial<Database['public']['Tables']['vaccines']['Insert']>;
      };
      health_records: {
        Row: {
          id: string;
          user_id: string;
          pet_id: string;
          type: string;
          title: string;
          description: string;
          date: string;
          end_date: string | null;
          veterinarian: string | null;
          is_resolved: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['health_records']['Row'], 'created_at'>;
        Update: Partial<Database['public']['Tables']['health_records']['Insert']>;
      };
      medications: {
        Row: {
          id: string;
          user_id: string;
          pet_id: string;
          name: string;
          dosage: string;
          frequency: string;
          start_date: string;
          end_date: string | null;
          notes: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['medications']['Row'], 'created_at'>;
        Update: Partial<Database['public']['Tables']['medications']['Insert']>;
      };
      expenses: {
        Row: {
          id: string;
          user_id: string;
          pet_id: string | null;
          category: string;
          description: string;
          amount: number;
          date: string;
          is_recurring: boolean;
          recurrence_day: number | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['expenses']['Row'], 'created_at'>;
        Update: Partial<Database['public']['Tables']['expenses']['Insert']>;
      };
    };
  };
};
