import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    `[Supabase] Missing env vars. URL=${!!supabaseUrl}, KEY=${!!supabaseAnonKey}. Check .env.local at project root.`
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
