import { createClient } from '@supabase/supabase-js';

// Configuración de Supabase
// Reemplaza con tus credenciales reales de Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://tu-proyecto.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'tu-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipo para los datos del formulario de presupuesto
type BudgetData = {
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
  presupuesto: string;
  detalles: string;
};

// Función para guardar datos de presupuesto
export const saveBudgetRequest = async (data: BudgetData, type: 'restaurant' | 'consulting') => {
  try {
    const { data: result, error } = await supabase
      .from('budget_requests')
      .insert([
        {
          ...data,
          type,
          created_at: new Date().toISOString(),
        }
      ]);

    if (error) throw error;
    return { success: true, data: result };
  } catch (error) {
    console.error('Error saving budget request:', error);
    return { success: false, error };
  }
};

// Tipo para los datos del formulario de contacto
type ContactData = {
  nombre: string;
  email: string;
  mensaje: string;
};

// Función para guardar mensajes de contacto
export const saveContactMessage = async (data: ContactData) => {
  try {
    const { data: result, error } = await supabase
      .from('contact_messages')
      .insert([
        {
          ...data,
          created_at: new Date().toISOString(),
        }
      ]);

    if (error) throw error;
    return { success: true, data: result };
  } catch (error) {
    console.error('Error saving contact message:', error);
    return { success: false, error };
  }
};