import React from 'react';
import { AuthView } from '../types';

interface WelcomeProps {
  onOpenAuth: (view: AuthView) => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onOpenAuth }) => {
  return (
    <div className="min-h-screen pt-20 flex flex-col items-center bg-black">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900/40 via-black/80 to-black"></div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fade-in">
          <h1 className="text-6xl md:text-9xl font-serif text-white mb-6 tracking-widest drop-shadow-[0_4px_10px_rgba(0,0,0,1)]">
            TIMELESS <span className="text-gold-shim font-light italic">BEAUTY</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/70 mb-12 font-light max-w-3xl mx-auto uppercase tracking-[0.2em]">
            Where shadow meets <span className="text-gallery-gold">Gold</span>.
          </p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center">
            <button 
              onClick={() => onOpenAuth(AuthView.LOGIN)}
              className="px-10 py-4 bg-gallery-gold text-black hover:bg-gallery-gold-light hover:scale-105 transition-all duration-300 uppercase tracking-[0.2em] text-xs font-bold border border-gallery-gold shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            >
              Enter Gallery
            </button>
            <button 
              onClick={() => onOpenAuth(AuthView.SIGNUP)}
              className="px-10 py-4 bg-transparent border border-gallery-gold text-gallery-gold hover:bg-gallery-gold hover:text-black transition-all duration-300 uppercase tracking-[0.2em] text-xs font-bold"
            >
              Become a Patron
            </button>
          </div>
        </div>
      </section>

      {/* Ancient Art Showcase */}
      <section className="w-full py-20 px-4 md:px-12 glass-panel mt-[-10vh] z-20 border-t border-gallery-gold/20 mx-4 shadow-[0_-10px_40px_rgba(0,0,0,1)] bg-black/90">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
             <div className="h-[1px] bg-gradient-to-r from-transparent via-gallery-gold/50 to-transparent flex-grow"></div>
             <h2 className="text-3xl font-serif text-gallery-gold tracking-[0.3em] uppercase">The Collection</h2>
             <div className="h-[1px] bg-gradient-to-r from-transparent via-gallery-gold/50 to-transparent flex-grow"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group relative overflow-hidden cursor-pointer border border-white/5 hover:border-gallery-gold/60 transition-colors duration-500">
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src={`https://picsum.photos/500/700?random=${i + 10}`} 
                    alt="Ancient Art" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
                   <div className="text-center p-6 border border-gallery-gold/50 m-4 bg-black/80 backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-xl font-serif text-gallery-gold mb-2 tracking-widest">ARTIFACT {i}</h3>
                      <p className="text-xs text-white/70 uppercase tracking-wider">View Details</p>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Welcome;