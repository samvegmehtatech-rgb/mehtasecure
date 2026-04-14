import { createClient } from '@supabase/supabase-js';
const SUPABASE_URL = 'https://melxfwpijqviytrutteu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1lbHhmd3BpanF2aXl0cnV0dGV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU3OTAyOTcsImV4cCI6MjA5MTM2NjI5N30.JSycjbdJNHiPSbJrKuzkcNVUWAr71MCC7u4gQCl0usA';
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
