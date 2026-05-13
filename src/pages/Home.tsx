import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.postimg.cc/d0h2JPT0/istockphoto-1385970223-1024x1024.jpg" 
            alt="Marketing digital and E-Commerce" 
            className="w-full h-full object-cover grayscale brightness-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl"
          >
            <h1 className=" text-white  text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.95]">
             Creamos tu tienda <br />
              <span className="sm:text-5xl md:text-8xl text-celeste">E-Commerce</span>
            </h1>
            <p className="text-white text-xl md:text-2xl  max-w-2xl mb-12 font-bold leading-relaxed">
              Desarrolladores especializados en estrategias de E-commerce y performance marketing para marcas que buscan crecer en el ámbito digital.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#contacto"
                className="bg-foreground text-background px-8 py-4 rounded-full text-lg font-medium hover:bg-celeste hover:text-white transition-all duration-300 flex items-center gap-2"
              >
                Empezar Proyecto <ArrowUpRight size={20} />
              </a>
              <a 
                href="#servicios"
                className="border border-foreground/20 px-8 py-4 rounded-full text-lg font-medium hover:border-celeste hover:bg-celeste hover:text-white transition-all duration-300"
              >
                Ver Servicios
              </a>
            </div>
          </motion.div>
        </div>

        
      </section>

      {/* Featured Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-celeste uppercase tracking-widest text-sm font-bold mb-4 block">Especialistas en Tiendanube</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Expertos en ecosistemas de venta online.</h2>
            <p className="text-lg text-foreground/60 leading-relaxed mb-8">
              No solo creamos tiendas, diseñamos experiencias de compra fluidas que maximizan la conversión y fidelizan al cliente desde el primer clic.
            </p>
            <ul className="space-y-4">
              {['Diseño UX Personalizado', 'Migraciones Estratégicas', 'Optimización de Checkout', 'Integraciones Avanzadas'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-foreground/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-celeste" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-square relative rounded-3xl overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" 
              alt="Digital Growth" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
