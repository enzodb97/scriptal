import { Check } from 'lucide-react';

const packs = [
  {
    title: 'PACKS PARA EMPRENDEDORES',
    subtitle: 'Para emprendimientos personales que quieren iniciar en la venta Online',
    features: [
      'Diseño simple',
      'Carga de 45 productos',
      'Configuraciones básicas',
      'Asesoramiento general'
    ],
    highlight: false,
  },
  {
    title: 'PACKS PARA EMPRESAS',
    subtitle: 'Para Empresas/Pymes que buscan crecer en la venta Online',
    features: [
      'Diseño con piezas gráficas',
      'Carga de Productos en cantidad',
      'Configuraciones múltiples',
      'Asesoramiento personalizado'
    ],
    highlight: true,
  },
  {
    title: 'PACKS PARA EVOLUCIÓN',
    subtitle: 'Para grandes empresas con alto volumen de facturación mensual',
    features: [
      'Diseño integral',
      'Migración masiva de Productos',
      'Configuraciones y Apps ilimitadas',
      'Asesoramiento y capacitación exclusiva'
    ],
    highlight: false,
  }
];

export function Pricing() {
  return (
    <section className="py-32 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto text-center mb-24">
        <span className="text-foreground/40 uppercase tracking-widest font-bold text-sm block mb-4">PACKS Y PRECIOS</span>
        <h2 className="text-5xl md:text-6xl font-black tracking-tight text-[#0A1F44]">Elegí el plan ideal para tu E-Commerce</h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {packs.map((pack) => (
          <div 
            key={pack.title}
            className={`bg-white rounded-[2rem] p-12 flex flex-col shadow-sm border ${
              pack.highlight ? 'border-[#0047BB]/20 ring-4 ring-[#0047BB]/5' : 'border-black/5'
            }`}
          >
            <h3 className="text-[1.75rem] font-black text-[#0A1F44] text-center mb-6 leading-tight uppercase px-4">
              {pack.title}
            </h3>
            <p className="text-foreground/50 text-center text-sm italic mb-12 font-medium leading-relaxed px-2">
              {pack.subtitle}
            </p>

            <div className="space-y-6 mb-16 flex-grow">
              {pack.features.map((feature) => (
                <div key={feature} className="flex items-center gap-4">
                  <div className="flex-shrink-0 text-[#0047BB]">
                    <Check size={20} strokeWidth={3} />
                  </div>
                  <span className="text-foreground/70 font-bold transition-colors hover:text-[#0A1F44]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => window.open('https://wa.me/543416466490', '_blank')}
              className="w-full bg-[#0047BB] text-white py-5 rounded-2xl text-lg font-black hover:bg-[#00368E] transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-[#0047BB]/20"
            >
              Consultar Precios
              <svg 
                viewBox="0 0 24 24" 
                className="w-6 h-6 fill-white"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
