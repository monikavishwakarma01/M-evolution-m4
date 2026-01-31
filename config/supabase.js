import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SECRET_KEY;

export const supabase = createClient(supabaseKey, supabaseUrl);