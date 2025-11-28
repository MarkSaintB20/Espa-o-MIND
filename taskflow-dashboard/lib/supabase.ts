import { createClient } from '@supabase/supabase-js';

// Instructions:
// 1. Create a Supabase project at https://supabase.com
// 2. Get your URL and ANON KEY
// 3. Create a .env.local file with:
//    NEXT_PUBLIC_SUPABASE_URL=your-url
//    NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
