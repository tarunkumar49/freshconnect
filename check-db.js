import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://zwgcdvoufxcguswverzi.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp3Z2Nkdm91ZnhjZ3Vzd3ZlcnppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg0MzQ3MjQsImV4cCI6MjA3NDAxMDcyNH0.ZIabA3phBF0KwD6yZ51453iaaDvHL_GbzOeNCJ-OXY0'
);

async function checkDatabase() {
  console.log('🔍 Checking database...\n');
  
  // Check profiles
  const { data: profiles } = await supabase.from('profiles').select('*');
  console.log('👥 Profiles:', profiles?.length || 0);
  
  // Check products
  const { data: products } = await supabase.from('products').select('*');
  console.log('📦 Products:', products?.length || 0);
  
  // Check cart items
  const { data: cartItems } = await supabase.from('cart_items').select('*');
  console.log('🛒 Cart Items:', cartItems?.length || 0);
}

checkDatabase();