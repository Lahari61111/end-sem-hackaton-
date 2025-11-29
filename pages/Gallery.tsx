import React, { useState } from 'react';
import { Artwork } from '../types';

const MOCK_ARTWORKS: Artwork[] = Array.from({ length: 9 }).map((_, i) => ({
  id: i,
  title: ['The Void', 'Golden Era', 'Cyber Renaissance', 'Silent Echo', 'Nature\'s Fury', 'Digital Dreams', 'Ancient Wisdom', 'Future Past', 'Ethereal'][i],
  artist: ['Elena V.', 'Marcus Aurelius', 'AI Gen 4', 'Unknown', 'Da Vinci Code', 'Satoshi', 'Plato', 'Neo', 'Ghost'][i],
  year: ['2024', '1400', '2077', '1920', '1500', '2023', '300 BC', '2050', '2025'][i],
  description: 'A masterpiece depicting the essence of the era.',
  imageUrl: `https://picsum.photos/600/800?random=${i + 20}`,
  category: i % 4 === 0 ? 'Modern' : i % 3 === 0 ? 'Ancient' : i % 2 === 0 ? 'Renaissance' : 'Futuristic',
}));

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [selectedArt, setSelectedArt] = useState<Artwork | null>(null);

  const filteredArt = filter === 'All' 
    ? MOCK_ARTWORKS 
    : MOCK_ARTWORKS.filter(art => art.category === filter);

  return (
    <div className="pt-24 px-4 pb-12 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gallery-gold/20 pb-8 animate-fade-in">
          <div>
            <h1 className="text-5xl font-serif text-gold-shim mb-2 tracking-widest uppercase">The Exhibits</h1>
          </div>
          
          <div className="flex gap-4 mt-8 md:mt-0 overflow-x-auto w-full md:w-auto scrollbar-hide py-2">
            {['All', 'Ancient', 'Renaissance', 'Modern', 'Futuristic'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 border transition-all duration-300 whitespace-nowrap uppercase text-xs tracking-[0.2em] ${
                  filter === cat 
                    ? 'bg-gallery-gold text-black border-gallery-gold shadow-[0_0_10px_rgba(212,175,55,0.4)]' 
                    : 'bg-transparent text-white/60 hover:text-gallery-gold border-white/20 hover:border-gallery-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArt.map((art) => (
            <div 
              key={art.id} 
              onClick={() => setSelectedArt(art)}
              className="group relative cursor-pointer animate-slide-up bg-black border border-white/10 hover:border-gallery-gold transition-all duration-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.1)]"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src={art.imageUrl} 
                  alt={art.title} 
                  className="w-full h-full object-cover transition-all duration-700 ease-out opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-0 transition-opacity duration-500"></div>
              </div>
              <div className="p-6 bg-black border-t border-white/10 group-hover:border-gallery-gold/30 relative z-10">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif text-white group-hover:text-gallery-gold transition-colors uppercase tracking-widest">{art.title}</h3>
                    <span className="text-[10px] border border-white/30 group-hover:border-gallery-gold group-hover:text-gallery-gold px-2 py-1 text-white/60 uppercase transition-colors">{art.category}</span>
                </div>
                <p className="text-white/50 text-xs tracking-wider uppercase">{art.artist}, {art.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedArt && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
          onClick={() => setSelectedArt(null)}
        >
          <div className="max-w-6xl w-full flex flex-col md:flex-row shadow-2xl border border-gallery-gold/30 bg-black animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="md:w-1/2 overflow-hidden">
              <img src={selectedArt.imageUrl} alt={selectedArt.title} className="w-full h-full object-cover grayscale-0" />
            </div>
            <div className="md:w-1/2 p-12 flex flex-col justify-center relative">
               <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gallery-gold/10 to-transparent pointer-events-none"></div>
              <span className="text-gallery-gold text-xs font-bold tracking-[0.3em] mb-4 uppercase border-b border-gallery-gold/30 pb-4 inline-block self-start">{selectedArt.category}</span>
              <h2 className="text-5xl font-serif text-gold-shim mb-4 uppercase">{selectedArt.title}</h2>
              <h3 className="text-xl text-white/60 mb-8 font-light italic">{selectedArt.artist}, {selectedArt.year}</h3>
              <p className="text-white/80 leading-loose mb-12 font-light text-sm tracking-wide border-l-2 border-gallery-gold/50 pl-6">{selectedArt.description}</p>
              <button 
                className="self-start bg-transparent border border-gallery-gold text-gallery-gold px-8 py-3 uppercase text-xs font-bold tracking-[0.2em] hover:bg-gallery-gold hover:text-black transition-all"
                onClick={() => setSelectedArt(null)}
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;