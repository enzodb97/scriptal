import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Send, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const schema = z.object({
  name: z.string().min(2, 'Ingresa tu nombre completo'),
  email: z.string().email('Email inválido'),
  company: z.string().optional(),
  message: z.string().min(10, 'Cuéntanos un poco más sobre tu proyecto'),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    console.log('Form data:', data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setSubmitted(true);
  };

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
      <div>
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-celeste font-bold uppercase tracking-widest text-sm"
        >
          Hablemos
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mt-4 leading-[1.1]"
        >
          ¿Tenes un proyecto en <span className="text-foreground/40">mente?</span>
        </motion.h1>
        
        <div className="mt-16 space-y-12">
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-foreground/40 mb-4">Email</h4>
            <p className="text-2xl font-medium hover:text-celeste transition-colors cursor-pointer">hola@scriptal.com</p>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-foreground/40 mb-4">Instagram</h4>
            <p className="text-2xl font-medium hover:text-celeste transition-colors cursor-pointer">@scriptal.digital</p>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-foreground/40 mb-4">Nuestras Oficinas</h4>
            <p className="text-2xl font-medium">Av. Francia 1390,<br />Santa Fe, AR</p>
          </div>
        </div>
      </div>

      <div className="bg-muted p-10 md:p-16 rounded-[3rem] border border-foreground/5 relative">
        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center h-full py-20"
          >
            <CheckCircle size={80} className="text-celeste mb-8" />
            <h2 className="text-3xl font-bold mb-4">¡Mensaje recibido!</h2>
            <p className="text-foreground/60">Nos pondremos en contacto contigo en menos de 24 horas hábiles.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="mt-8 text-celeste font-bold hover:underline"
            >
              Enviar otro mensaje
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-2">Nombre</label>
                <input 
                  {...register('name')}
                  placeholder="Martin Perez"
                  className="w-full bg-background/50 border border-foreground/10 rounded-2xl p-4 focus:border-celeste outline-none transition-all placeholder:text-foreground/10"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1 ml-2">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-2">Email</label>
                <input 
                  {...register('email')}
                  placeholder="martinp@gmail.com"
                  className="w-full bg-background/50 border border-foreground/10 rounded-2xl p-4 focus:border-celeste outline-none transition-all placeholder:text-foreground/10"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1 ml-2">{errors.email.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-2">Empresa </label>
              <input 
                {...register('company')}
                placeholder="Scriptal Inc."
                className="w-full bg-background/50 border border-foreground/10 rounded-2xl p-4 focus:border-celeste outline-none transition-all placeholder:text-foreground/10"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-2">Mensaje</label>
              <textarea 
                {...register('message')}
                rows={5}
                placeholder="Cuéntanos un poco sobre tu proyecto, objetivos y plazos."
                className="w-full bg-background/50 border border-foreground/10 rounded-2xl p-4 focus:border-celeste outline-none transition-all resize-none placeholder:text-foreground/10"
              />
              {errors.message && <p className="text-red-500 text-xs mt-1 ml-2">{errors.message.message}</p>}
            </div>

            <button
              disabled={isSubmitting}
              className="w-full bg-foreground text-background py-5 rounded-3xl text-lg font-bold hover:bg-celeste hover:text-white transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isSubmitting ? 'Enviando...' : (
                <>Enviar Mensaje <Send size={20} /></>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
