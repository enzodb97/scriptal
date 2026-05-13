import { motion } from 'motion/react';

const ecosystemApps = [
  { name: 'Mercado Pago', logo: 'https://i.postimg.cc/W10vKTpK/channels4-profile.jpg' },
  { name: 'MODO', logo: 'https://i.postimg.cc/zGpr5pWM/1200x0.webp' },
  { name: 'Nave', logo: 'https://navenegocios.ar/content/dam/galicia/nave/images/logo/Logo%20Nave.jpg/jcr:content/renditions/Galicia-Desktop.jpeg' },
  { name: 'Getnet', logo: 'https://i.postimg.cc/gkD56jJh/svgviewer-png-output.png' },
  { name: 'Go Cuotas', logo: 'https://s3.us-east-005.backblazeb2.com/gocuotas-assets/assets/img/logo-8ae52d1d1ff80f78868cf8e38326e896525c0dc65840631b5150a5f24bdcceee.svg' },
  { name: 'Ualá Bis', logo: 'https://images.ctfassets.net/6n252fx9hkkr/5bbwWXMGRx0off0MMEg5Q8/5a663a001ae95b01ee24b4cfd2dcdd16/Logo_Uala%C3%8C_-Bis.webp' },
  { name: 'Andreani', logo: 'https://componentesui.blob.core.windows.net/recursos/logos-gla/isologo-195.png' },
  { name: 'Correo Argentino', logo: '	https://www.correoargentino.com.ar/sites/default/files/logo-correo.png' },
  { name: 'Astroselling', logo: '	https://www.astroselling.com/wp-content/themes/locurasleal/img/logo.svg' },
  { name: 'Coretava', logo: 'https://i.postimg.cc/FRRw94mh/coretava-logo-DLLK-BOS.png' },
  { name: 'Clientify', logo: 'https://i.postimg.cc/1tvPHBRV/clientify-logo-300x73.webp' },
  { name: 'Envia.com', logo: 'https://assets.envia.com/uploads/landing/images/countries/MEX/logo-dark.svg' },
  
 
];

const ecosystemCards = [
  {
    id: 'pagonube',
    title: 'Pagonube',
    description: 'Cobrá tus ventas con el respaldo y seguridad de Tiendanube y ahorrá el costo por transacción.',
  },
  {
    id: 'envionube',
    title: 'Envíonube',
    description: 'Una solución de envíos que ofrece tarifas más económicas y simplifica el proceso de entregas.',
  },
  {
    id: 'marketingnube',
    title: 'Marketingnube',
    description: 'Atraé, conectá y fidelizá a tus clientes con mensajes automatizados y personalizados.',
  },
  {
    id: 'chatnube',
    title: 'Chatnube',
    description: 'Automatizá tu atención al cliente en WhatsApp y vendé más con un asistente impulsado por IA.',
  }
];

export function Ecosystem() {
  return (
    <section className="bg-[#0047BB] py-32 px-6 overflow-hidden relative">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <span className="text-white/60 uppercase tracking-[0.2em] font-bold text-sm block mb-4">EL PODER DEL ECOSISTEMA TIENDANUBE</span>
        <h2 className="text-white text-4xl md:text-6xl font-black">Integramos tu Tienda con las mejores aplicaciones</h2>
      </div>

      {/* App Icons Grid */}
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4 mb-32">
        {ecosystemApps.map((app) => (
          <div key={app.name} className="bg-white rounded-xl p-4 w-32 h-16 flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
            <img src={app.logo} alt={app.name} className="max-h-8 w-auto object-contain" referrerPolicy="no-referrer" />
          </div>
        ))}
      </div>

      {/* Main Feature Area */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative">
        {/* Left Cards */}
        <div className="space-y-8 order-2 md:order-1">
          {ecosystemCards.slice(0, 2).map((card) => (
            <motion.div 
              key={card.id}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-3xl p-10 shadow-xl border border-white/10"
            >
              <div className="flex items-center gap-2 mb-4">
                
                <h3 className="text-2xl font-black text-[#0047BB]">{card.title}</h3>
              </div>
              <p className="text-foreground/60 leading-relaxed font-medium">{card.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Center Illustration */}
        <div className="relative flex justify-center order-1 md:order-2">
          <div className="absolute inset-0 bg-white/10 rounded-full blur-[100px] -z-10" />
          <div className="relative rounded-full border-2 border-white/20 p-8">
            <div className="rounded-full border border-white/10 p-4">
              <img 
                src="https://i.postimg.cc/wBWb4GJx/10601494.jpg" 
                alt="Expert" 
                className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-white shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Trusted Badge */}
            <div className="absolute top-1/2 -left-10 -translate-y-1/2 bg-white rounded-full p-4 shadow-xl border border-[#0047BB]/10 max-w-[140px] text-center">
              <div className="text-[10px] uppercase font-black text-[#0047BB] leading-tight">especialista</div>
              <div className="font-black text-xs text-[#0047BB]">tiendanube</div>
            </div>
          </div>
        </div>

        {/* Right Cards */}
        <div className="space-y-8 order-3">
          {ecosystemCards.slice(2, 4).map((card) => (
            <motion.div 
              key={card.id}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-3xl p-10 shadow-xl border border-white/10"
            >
              <div className="flex items-center gap-2 mb-4">
                
                <h3 className="text-2xl font-black text-[#0047BB]">{card.title}</h3>
              </div>
              <p className="text-foreground/60 leading-relaxed font-medium">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
