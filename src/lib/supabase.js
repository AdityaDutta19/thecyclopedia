// ─── Supabase Client ───────────────────────────────────────────────────────
// Make sure your .env file has VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY set.
// These values come from your Supabase project dashboard → Settings → API.

import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = import.meta.env.VITE_SUPABASE_URL
const supabaseKey  = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
