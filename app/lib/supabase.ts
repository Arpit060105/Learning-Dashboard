import { createClient } from '@supabase/supabase-js'

// This is the TypeScript type for a course row from our database
export type Course = {
  id: string
  title: string
  progress: number
  icon_name: string
  created_at: string
}

// Create and export the Supabase client
// process.env reads the values from your .env.local file
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)