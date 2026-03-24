'use client';

import { useForm } from 'react-hook-form';
import { saveBudgetRequest } from '@/lib/supabase';
import { useToast } from '@/contexts/ToastContext';

interface FormData {
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
  presupuesto: string;
  detalles: string;
}

export default function ConsultingForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>();
  const { addToast } = useToast();

  const onSubmit = async (data: FormData) => {
    const result = await saveBudgetRequest(data, 'consulting');
    if (result.success) {
      addToast('¡Presupuesto solicitado exitosamente! Te contactaremos pronto.', 'success');
      reset();
    } else {
      addToast('Error al enviar el formulario. Por favor, inténtalo de nuevo.', 'error');
    }
  };

  const formFields = [
    { name: 'nombre', label: 'Nombre', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true, pattern: /^\S+@\S+$/i, patternMessage: 'Email inválido' },
    { name: 'telefono', label: 'Teléfono', type: 'tel', required: true },
    { name: 'empresa', label: 'Empresa', type: 'text', required: true },
    { name: 'presupuesto', label: 'Presupuesto Estimado (€)', type: 'text', required: false }
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        {formFields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="block text-sm font-medium text-white/70 mb-2">
              {field.label}
              {field.required && <span className="text-purple-400 ml-1">*</span>}
            </label>
            <input
              type={field.type}
              id={field.name}
              {...register(field.name as keyof FormData, { 
                required: field.required ? 'Este campo es obligatorio' : false,
                pattern: field.pattern ? { value: field.pattern, message: field.patternMessage! } : undefined
              })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
            />
            {errors[field.name as keyof FormData] && (
              <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors[field.name as keyof FormData]?.message}
              </p>
            )}
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="detalles" className="block text-sm font-medium text-white/70 mb-2">
          Detalles del Proyecto <span className="text-purple-400">*</span>
        </label>
        <textarea
          id="detalles"
          rows={4}
          {...register('detalles', { required: 'Este campo es obligatorio' })}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 resize-none"
          placeholder="Describe tu empresa, sector, procesos tediosos a automatizar..."
        ></textarea>
        {errors.detalles && (
          <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {errors.detalles.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-6 rounded-xl font-semibold hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      >
        <span className="flex items-center justify-center gap-2">
          {isSubmitting ? (
            <>
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Enviando...
            </>
          ) : (
            <>
              Enviar Presupuesto
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </>
          )}
        </span>
      </button>
    </form>
  );
}
