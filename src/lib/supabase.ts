import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://myucxncdvjmhyhbxcoxg.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15dWN4bmNkdmptaHloYnhjb3hnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2Njg5NjQsImV4cCI6MjA3NzI0NDk2NH0.GGTSjBWQ2whk2zks3dQp0afNV3139n56n8sIWBKVeUw';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
