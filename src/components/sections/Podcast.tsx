import { motion } from 'motion/react';
import { Play, Pause, MoreHorizontal, PlusCircle } from 'lucide-react';
import { useState, useRef } from 'react';

export function Podcast() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="bg-[#2D2B2E] py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-celeste/60 uppercase tracking-widest font-bold text-sm block mb-6">NUESTRO PODCAST</span>
          <h2 className="text-white text-5xl md:text-7xl font-black leading-tight mb-8">
            Taza de <br />
            <span className="text-white/40">conversión</span>
          </h2>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-lg">
            Un podcast para escalar un eCommerce (y no morir en el intento). 
            ¿Todavía esperás que tus clientes vayan a tu local? Con marketing digital y e-commerce, tu negocio puede vender las 24 horas, todos los días
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-[#1E1E1E] rounded-[2rem] p-10 md:p-14 shadow-2xl relative overflow-hidden group"
        >
          {/* Audio Element */}
          <audio 
            ref={audioRef} 
            src="https://files.catbox.moe/m488pk.mp3" 
            onEnded={() => setIsPlaying(false)}
          />

          <div className="flex flex-col md:flex-row gap-10 items-center">
            {/* Album Cover */}
            <div className="relative w-full md:w-64 h-64 flex-shrink-0 group">
              <img 
                src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=600" 
                alt="Podcast Scriptal" 
                className="w-full h-full object-cover rounded-2xl shadow-lg transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 rounded-2xl" />
              <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white font-bold uppercase tracking-widest">
                Podcast
              </div>
            </div>

            {/* Sidebar Controls (Spotify style) */}
            <div className="flex-grow w-full text-white">
              <div className="flex justify-between items-start mb-1">
                <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#1DB954]" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.503 17.29a.75.75 0 01-1.031.25c-2.83-1.73-6.4-2.12-10.603-1.16a.75.75 0 11-.335-1.46c4.61-1.05 8.567-.6 11.719 1.34a.75.75 0 01.25 1.03zM18.8 14.1a.938.938 0 01-1.289.31c-3.23-1.98-8.157-2.56-11.97-1.4a.936.936 0 11-.548-1.81c4.37-1.32 9.78-.65 13.5 1.63.4.24.53.76.3 1.17zM18.94 10.75c-3.87-2.3-10.26-2.51-13.98-1.38a.936.936 0 01-.54-1.79c4.27-1.3 11.33-1.04 15.8 1.61a.936.936 0 01-.96 1.61v-.05z"/>
                </svg>
              </div>

              <h3 className="text-3xl font-black mb-1 truncate">¿Hot Sale?</h3>
              <p className="text-white/40 text-sm mb-6 flex items-center gap-2">
                <span className="bg-white/10 px-1 rounded text-[10px] font-bold">Muestra</span>
                07 may &bull; Taza de conversión
              </p>

              <div className="flex items-center gap-6 mb-8">
                <button className="text-white/60 hover:text-white transition-colors">
                  <PlusCircle size={28} />
                </button>
                <span className="text-sm font-bold text-white/80">Guardar en Spotify</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button className="text-white/40 hover:text-white transition-colors">
                    <MoreHorizontal size={24} />
                  </button>
                </div>
                
                <button 
                  onClick={togglePlay}
                  className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform shadow-xl"
                >
                  {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                </button>
              </div>

              {/* Fake Progress Bar */}
              <div className="mt-8 flex items-center gap-3">
                <span className="text-[10px] text-white/40 font-bold">0:00</span>
                <div className="flex-grow h-1 bg-white/10 rounded-full relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-full w-[20%] bg-white group-hover:bg-[#1DB954]" />
                </div>
                <span className="text-[10px] text-white/40 font-bold">0:08</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
