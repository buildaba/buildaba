import { createClient } from '@supabase/supabase-js'
import { logger } from '../utils/logger'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  const errorMessage = 'FATAL: Supabase credentials not found. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.'
  logger.error(errorMessage)
  throw new Error(errorMessage)
}

let supabaseClient
try {
  supabaseClient = createClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    }
  )
  logger.info('Supabase client initialized successfully')
} catch (error) {
  logger.error('Failed to initialize Supabase client:', error)
  throw new Error(`Supabase initialization failed: ${error.message}`)
}

export const supabase = supabaseClient
