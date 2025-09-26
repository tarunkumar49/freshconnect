import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://dvnlxczdmvahcwfhfmwf.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2bmx4Y3pkbXZhaGN3ZmhmbXdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2OTA3ODgsImV4cCI6MjA3NDI2Njc4OH0.K1-P0QymrSj-EtblOyp0Vy3mexF7SxvgTdAEyVYNGNY'
);

// Test connection and create profiles table
async function setup() {
  try {
    // Create profiles table
    const { error } = await supabase.rpc('exec', {
      sql: `
        CREATE TABLE IF NOT EXISTS profiles (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
          user_type TEXT,
          full_name TEXT,
          phone_number TEXT,
          location TEXT,
          business_name TEXT,
          business_type TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
        
        ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
        
        DROP POLICY IF EXISTS "Users can manage own profile" ON profiles;
        CREATE POLICY "Users can manage own profile" ON profiles 
        FOR ALL USING (auth.uid() = user_id);
      `
    });
    
    if (error) {
      console.error('Error:', error);
    } else {
      console.log('Database setup complete!');
    }
  } catch (err) {
    console.error('Setup failed:', err);
  }
}

setup();