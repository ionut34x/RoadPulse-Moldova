import { createClient } from '@supabase/supabase-js';

// Poți folosi valori din .env.local dacă le ai definite acolo
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

// Creează clientul Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
