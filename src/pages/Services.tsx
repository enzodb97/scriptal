import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, TrendingUp, Search, Zap, Code, Shield, X, Check } from 'lucide-react';
import { useState } from 'react';

const services = [
  {
    id: 'tiendanube',
    title: 'Tiendanube ',
    description: 'Diseño y desarrollo de tiendas de alto rendimiento en Tiendanube. Optimizamos cada touchpoint para maximizar tus ventas.',
    icon: ShoppingBag,
    color: 'bg-blue-50',
    details: {
      features: [
        'Estrategia de conversión (CRO)',
        'Diseño de interfaz (UI) exclusivo',
        'Carga masiva y optimización de catálogo',
        'Configuración de pasarelas de pago y envíos',
        'Integración con herramientas externas',
        'Capacitación para autogestión'
      ],
      description: 'Llevamos tu tienda al siguiente nivel con una implementación profesional que no solo se ve bien, sino que vende. Como Partners Especialistas, conocemos todos los secretos de la plataforma.'
    }
  },
  {
    id: 'performance',
    title: 'Marketing de Performance',
    description: 'Campañas orientadas a resultados reales. Gestión experta de Meta Ads y Google Ads.',
    icon: TrendingUp,
    color: 'bg-slate-50',
    details: {
      features: [
        'Auditoría general',
        'Estrategia de Funnel Completo',
        'A/B Testing de creativos y audiencias',
        'Reportes mensuales de rendimiento (Data Studio)',
        'Escalado de presupuestos basado en rentabilidad'
      ],
      description: 'Dejamos de hablar de impresiones para hablar de facturación. Nuestras campañas están diseñadas para encontrar a tu cliente ideal en el momento exacto.'
    }
  },
  {
    id: 'seo',
    title: 'SEO & Visibilidad',
    description: 'Posicionamiento orgánico de largo plazo. Auditorías técnicas y estrategia de contenidos basada en data.',
    icon: Search,
    color: 'bg-emerald-50',
    details: {
      features: [
        'SEO Técnico (On-page)',
        'Estrategia de Palabras Clave (Keywords)',
        'Link Building de autoridad',
        'Optimización de contenidos existentes',
        'Google Search Console setup'
      ],
      description: 'Aparece donde tus clientes te buscan. Construimos una base sólida para que tu tráfico orgánico sea tu canal de venta más rentable.'
    }
  },
  {
    id: 'speed',
    title: 'Velocidad & Optimización',
    description: 'Core Web Vitals al límite. Aseguramos que tu sitio cargue instantáneamente en cualquier dispositivo.',
    icon: Zap,
    color: 'bg-orange-50',
    details: {
      features: [
        'Optimización de imágenes masiva',
        'Reducción de JS/CSS bloqueante',
        'Implementación de Lazy Loading avanzado',
        'Cacheado de servidor y navegador',
        'Mejora de puntajes PageSpeed Insights'
      ],
      description: 'Cada milisegundo cuenta. Un sitio rápido no solo mejora la experiencia de usuario, sino que es amado por Google y aumenta radicalmente la conversión.'
    }
  },
 {
  id: 'custom',
  title: 'Desarrollo de Software',
  description: 'Creamos sistemas de escritorio y aplicaciones web a medida para optimizar procesos, automatizar tareas y potenciar el crecimiento de tu empresa.',
  icon: Code,
  color: 'bg-purple-50',
  details: {
    features: [
      'Desarrollo de sistemas de escritorio personalizados',
      'Creación de aplicaciones web modernas y escalables',
      'Automatización de procesos empresariales',
      'Integración con bases de datos y APIs',
      'Diseño de interfaces rápidas, intuitivas y profesionales',
      'Análisis y desarrollo según las necesidades de tu negocio',
      'Landing pages y paneles administrativos de alta conversión',
      'Soporte, mantenimiento y mejoras continuas'
    ],
    description: 'Desarrollamos soluciones digitales adaptadas a cada empresa, enfocadas en rendimiento, escalabilidad y experiencia de usuario.'
  }
},
  {
    id: 'strategy',
    title: 'Estrategia & Consultoría',
    description: 'Mapeo estratégico del funnel de ventas y acompañamiento directo en la toma de decisiones críticas.',
    icon: Shield,
    color: 'bg-red-50',
    details: {
      features: [
        'Mapeo de Customer Journey',
        'Análisis de Competencia Profundo',
        'Proyecciones de Venta y Stock',
        'Mentoría 1:1 con Directivos',
        'Workshop de Innovación Digital'
      ],
      description: 'No somos solo ejecutores, somos socios estratégicos. Te ayudamos a ver el bosque cuando el día a día no te permite salir de los árboles.'
    }
  }
];

export function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      <div className="mb-24">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-celeste font-bold uppercase tracking-widest text-sm"
        >
          Nuestra Expertise
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mt-4 max-w-3xl leading-[1.1]"
        >
          Servicios diseñados para el <span className="text-foreground/40">crecimiento exponencial.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="group p-10 rounded-[2.5rem] bg-muted border border-transparent hover:border-celeste/20 transition-all duration-500 flex flex-col h-full"
          >
            <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
              <service.icon className="text-celeste" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
            <p className="text-foreground/60 leading-relaxed flex-grow">
              {service.description}
            </p>
            <button 
              onClick={() => setSelectedService(service)}
              className="mt-8 pt-8 border-t border-foreground/5 opacity-100 group-hover:opacity-100 transition-opacity duration-500 flex items-center gap-2 text-sm font-bold text-celeste cursor-pointer"
            >
              Saber más <div className="w-8 h-[1px] bg-celeste" />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Modal Detailed View */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <div className="p-10 md:p-14">
                <button 
                  onClick={() => setSelectedService(null)}
                  className="absolute top-8 right-8 text-foreground/40 hover:text-foreground transition-colors p-2 rounded-full bg-muted"
                >
                  <X size={20} />
                </button>

                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-12 h-12 rounded-xl bg-celeste/10 flex items-center justify-center`}>
                    <selectedService.icon className="text-celeste" size={24} />
                  </div>
                  <h2 className="text-3xl font-bold">{selectedService.title}</h2>
                </div>

                <p className="text-lg text-foreground/70 leading-relaxed mb-10">
                  {selectedService.details.description}
                </p>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-celeste mb-4">¿Qué incluye?</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedService.details.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-celeste/20 flex items-center justify-center">
                          <Check className="text-celeste" size={12} strokeWidth={3} />
                        </div>
                        <span className="text-sm font-medium text-foreground/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedService(null);
                    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full mt-12 bg-foreground text-background py-5 rounded-2xl text-lg font-bold hover:bg-celeste hover:text-white transition-all duration-300"
                >
                  Consultar sobre este servicio
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Process Section */}
      <div className="mt-40 bg-foreground text-background rounded-[4rem] p-12 md:p-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-celeste/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        
        <h2 className="text-4xl md:text-5xl font-bold mb-16 relative z-10">Cómo trabajamos.</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          {[
            { id: '01', title: 'Descubrimiento', text: 'Analizamos tu negocio, competencia y objetivos.' },
            { id: '02', title: 'Estrategia', text: 'Diseñamos un plan táctico basado en datos.' },
            { id: '03', title: 'Ejecución', text: 'Implementación ágil con revisiones constantes.' },
            { id: '04', title: 'Escalado', text: 'Optimización de resultados y expansión.' }
          ].map((item) => (
            <div key={item.id}>
              <span className="text-celeste text-lg font-bold block mb-4">{item.id}</span>
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p className="text-background/50 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
