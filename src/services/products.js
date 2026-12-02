import { supabase } from '../lib/supabaseClient.js'

export async function fetchActiveProducts() {
  if (!supabase) return null

  const { data, error } = await supabase
    .from('products')
    .select('id, name, category, unit_price')
    .eq('active', true)
    .order('name')

  if (error) throw error
  return data
}
