import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

// Basic runtime guard to help diagnose misconfiguration without exposing secrets
if (!supabaseUrl || !supabaseAnonKey) {
  // Do not print actual values; just alert missing config
  // eslint-disable-next-line no-console
  console.error(
    'Supabase configuration missing: ensure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set in .env.local.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
