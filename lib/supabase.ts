import { createClient } from '@supabase/supabase-js';

// .env.local dosyasındaki adresleri çekiyoruz
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Supabase istemcisini oluşturup dışarı aktarıyoruz
export const supabase = createClient(supabaseUrl, supabaseKey);