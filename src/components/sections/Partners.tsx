import { motion } from 'motion/react';

const partners = [
  /*{ name: 'Meta  Partners', logo: 'https://i.postimg.cc/DzKHRgNq/descarga-(10).png' },*/
  /*{ name: 'Google Partner', logo: 'https://i.postimg.cc/LsMwGTWD/descarga-(11).png' },*/
  { name: 'Tiendanube Partners', logo: 'https://i.postimg.cc/hGq6NrYr/descarga-(12).png' },
  { name: 'Shopify Partners', logo: 'https://i.postimg.cc/s2RqbcLK/descarga-(2).jpg' },
  /*{ name: 'Pinterest Partners', logo: 'https://cdn.worldvectorlogo.com/logos/pinterest-2.svg' },,*/
  /*{ name: 'TikTok Marketing Partners', logo: 'https://cdn.worldvectorlogo.com/logos/tiktok-logo.svg' },*/
];

export function Partners() {
  return (
    <section className="bg-foreground py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-background text-3xl md:text-4xl font-bold tracking-tight">Somos <span className="text-celeste">Partners</span></h2>
      </div>
      
     <div className="flex justify-center w-full relative">
  <motion.div
    className="flex gap-20 items-center justify-center whitespace-nowrap px-10"
  >
    {[...partners].map((partner, idx) => (
      <div
        key={idx}
        className="bg-white/95 rounded-xl px-10 py-6 min-w-[240px] flex items-center justify-center h-20"
      >
        <img
          src={partner.logo}
          alt={partner.name}
          className="max-h-8 w-auto object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
          referrerPolicy="no-referrer"
        />
      </div>
    ))}
  </motion.div>
</div>
    </section>
  );
}
