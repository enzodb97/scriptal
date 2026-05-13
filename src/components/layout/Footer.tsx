export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
        <div className="space-y-4 col-span-1 md:col-span-1">
          <button onClick={() => scrollToSection('inicio')} className="text-2xl font-bold tracking-tighter cursor-pointer">
            SCRIPTAL<span className="text-celeste">.</span>
          </button>
          <p className="text-background/60 text-sm leading-relaxed max-w-xs">
            Transformando visiones digitales en resultados extraordinarios con tecnología moderna y diseño refinado.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Navegación</h4>
          <ul className="space-y-4 text-sm text-background/60">
            <li><button onClick={() => scrollToSection('inicio')} className="hover:text-celeste transition-colors cursor-pointer">Inicio</button></li>
            <li><button onClick={() => scrollToSection('servicios')} className="hover:text-celeste transition-colors cursor-pointer">Servicios</button></li>
            <li><button onClick={() => scrollToSection('casos')} className="hover:text-celeste transition-colors cursor-pointer">Casos de Éxito</button></li>
            <li><button onClick={() => scrollToSection('contacto')} className="hover:text-celeste transition-colors cursor-pointer">Contacto</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Servicios</h4>
          <ul className="space-y-4 text-sm text-background/60">
            <li>E-commerce</li>
            <li>Marketing Digital</li>
            <li>Performance & SEO</li>
            <li>Branding Strategy</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Contacto</h4>
          <ul className="space-y-4 text-sm text-background/60">
            <li>hola@scriptal.com</li>
            <li>+54 341 646 490</li>
            <li>Rosario, Santa Fe, Argentina</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-background/40 gap-8">
        <p>&copy; {new Date().getFullYear()} Scriptal Digital Agency. Todos los derechos reservados.</p>
        
        <div className="flex flex-wrap items-center gap-8 font-bold uppercase tracking-widest">
          <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">LinkedIn <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center"><span className="text-[10px]">IN</span></div></a>
          <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">Instagram <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center"><span className="text-[10px]">IG</span></div></a>
          <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">TikTok <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center"><span className="text-[10px]">TK</span></div></a>
        </div>

       
      </div>
    </footer>
  );
}
