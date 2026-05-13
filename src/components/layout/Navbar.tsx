import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useScroll, useTransform } from 'motion/react';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Inicio', id: 'inicio' },
  { name: 'Servicios', id: 'servicios' },
  { name: 'Casos de Éxito', id: 'casos' },
  { name: 'Contacto', id: 'contacto' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  

  


  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-xl border-b border-black/5"
     
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button 
          onClick={() => scrollToSection('inicio')} 
          className="text-xl font-bold tracking-tighter text-foreground group cursor-pointer text-left"
        >
          SCRIPTAL<span className="text-celeste">.</span>
          <div className="h-0.5 w-0 group-hover:w-full bg-celeste transition-all duration-300" />
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-medium transition-colors hover:text-celeste cursor-pointer text-foreground/70"
              >
                {link.name}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => scrollToSection('contacto')}
              className="bg-foreground text-background px-6 py-2 rounded-full text-sm font-medium hover:bg-celeste hover:text-white transition-all duration-300 cursor-pointer"
            >
              Contactar
            </button>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-foreground/5 p-6 space-y-4"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="block w-full text-left text-lg font-medium text-foreground/80 py-2"
            >
              {link.name}
            </button>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}
