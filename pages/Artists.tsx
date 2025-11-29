import React from 'react';
import { Artist } from '../types';

const ARTISTS: Artist[] = [
  { id: 1, name: 'Elena Vance', specialty: 'Digital Surrealism', imageUrl: 'https://picsum.photos/300/300?random=50', bio: 'Elena merges code with canvas to create dreamscapes.' },
  { id: 2, name: 'Marcus Steel', specialty: 'Industrial Sculpture', imageUrl: 'https://picsum.photos/300/300?random=51', bio: 'Forging emotions out of raw cold metal.' },
  { id: 3, name: 'Suki Sato', specialty: 'Traditional Ink', imageUrl: 'https://picsum.photos/300/300?random=52', bio: 'Preserving ancient techniques in a modern world.' },
];

const Artists: React.FC = () => {
  return (
    <div className="pt-24 px-4 pb-12 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-serif text-gold-shim mb-16 border-b border-gallery-gold/20 pb-8 tracking-widest uppercase">The Artists</h1>
        
        <div className="space-y-24">
          {ARTISTS.map((artist, index) => (
            <div 
              key={artist.id} 
              className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''} animate-slide-up`}
            >
              <div className="w-64 h-64 flex-shrink-0 relative group">
                 <div className="absolute inset-0 border border-gallery-gold/30 rotate-6 group-hover:rotate-12 group-hover:border-gallery-gold transition-all duration-700"></div>
                 <div className="absolute inset-0 border border-white/20 -rotate-6 group-hover:-rotate-12 group-hover:border-white transition-all duration-700"></div>
                <img 
                  src={artist.imageUrl} 
                  alt={artist.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 relative z-10 shadow-2xl" 
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-4xl font-serif text-white mb-4 tracking-widest uppercase group-hover:text-gold-shim transition-colors duration-500 cursor-default">{artist.name}</h2>
                <p className="text-gallery-gold mb-6 text-xs uppercase tracking-[0.2em] font-bold border-b border-gallery-gold/20 pb-2 inline-block">{artist.specialty}</p>
                <p className="text-white/80 text-xl font-serif italic">"{artist.bio}"</p>
                <button className="mt-8 px-8 py-3 border border-white/30 text-white hover:border-gallery-gold hover:text-gallery-gold transition-all text-xs font-bold uppercase tracking-[0.2em] hover:bg-gallery-gold/10">
                  View Works
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Artists;