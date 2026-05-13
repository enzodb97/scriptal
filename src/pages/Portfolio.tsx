import { motion } from 'motion/react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

const categories = ['Todos', 'E-commerce', 'Branding', 'Ads'];

const projects = [
  {
    title: 'Hardway',
    category: 'E-commerce',
    image: 'https://i.postimg.cc/t4W56H4k/image.png',
    size: 'lg',
  },
    {
    title: 'The Bag Belt',
    category: 'E-commerce',
    image: 'https://i.postimg.cc/qRbXrJ16/image.png',
    size: 'lg',
  },
  {
    title: 'Filipa',
    category: 'E-commerce',
    image: 'https://i.postimg.cc/mgf3B6yp/image.png',
    size: 'lg',
  },
  {
    title: 'Hardway',
    category: 'Ads',
    image: 'https://i.postimg.cc/6pfMSXxQ/image.png',
    size: 'sm',
  },
  {
    title: 'The Bag Belt',
    category: 'E-commerce',
    image: 'https://i.postimg.cc/qRbXrJ16/image.png',
    size: 'lg',
  },
  {
    title: 'Danas',
    category: 'Branding',
    image: 'https://i.postimg.cc/gj0pwDqd/image.png',
    size: 'sm',
  },
  {
    title: 'Sahutea',
    category: 'Branding',
    image: 'https://i.postimg.cc/BnF01tFr/image.png',
    size: 'sm',
  }
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredProjects = activeCategory === 'Todos' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Casos de Éxito<span className="text-celeste">.</span></h1>
        
        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mt-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-8 py-3 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === cat 
                  ? "bg-foreground text-background" 
                  : "bg-muted text-foreground/60 hover:bg-foreground/5"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[300px]">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.title}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className={cn(
              "group relative rounded-[2.5rem] overflow-hidden cursor-pointer",
              project.size === 'lg' ? "md:row-span-2" : "md:row-span-1"
            )}
          >
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
              <span className="text-celeste text-xs font-bold uppercase tracking-widest mb-2">{project.category}</span>
              <h3 className="text-background text-3xl font-bold">{project.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Social Proof */}
      <div className="mt-40 text-center">
        <p className="text-foreground/40 text-sm uppercase tracking-widest font-medium mb-12">Principales empresas que confían en nosotros</p>
        <div className="flex flex-wrap justify-center gap-12 grayscale opacity-40">
          {['Hardway', 'The Bag Belt', 'Hebbra', 'Filipa', 'Dale pue', 'Beautiful Studio', 'Danas', 'Sahutea', 'San Jose'].map(brand => (
            <span key={brand} className="text-2xl font-black italic">{brand}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
