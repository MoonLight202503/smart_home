import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://wtgaqfxfyucesdnbqnxr.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind0Z2FxZnhmeXVjZXNkbmJxbnhyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNTI5OTgsImV4cCI6MjA3NzgyODk5OH0.LQS7E3BnPmcOT1Q4I1PuNwjGqL5h3kWyMdrP9AedOyM'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
)