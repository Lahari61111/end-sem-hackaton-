import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-24 px-4 pb-12 min-h-screen bg-black">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-serif text-white mb-12 animate-fade-in tracking-[0.3em] uppercase">About Us</h1>
        
        <div className="glass-panel p-12 mb-16 animate-slide-up border-t border-gallery-gold/20">
          <p className="text-2xl text-white leading-relaxed mb-8 font-serif">
            "The Art Gallery" is not merely a place to view pictures; it is a <span className="text-gallery-gold font-bold border-b border-gallery-gold">sanctuary</span>. 
            Founded in 2024, we aim to bridge the gap between the tactile history of ancient artifacts 
            and the boundless possibilities of the digital future.
          </p>
          <p className="text-lg text-white/60 leading-relaxed font-light uppercase tracking-wide">
            We believe that art is the universal language of humanity. Our collection spans millenia, 
            bringing together the raw expression of early man and the algorithmic perfection of artificial intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-white/10 hover:border-gallery-gold transition-colors duration-500 group">
                <h3 className="text-xl font-serif text-white group-hover:text-gallery-gold mb-4 uppercase tracking-widest transition-colors">Mission</h3>
                <p className="text-white/60 text-sm font-light">To preserve beauty in all its forms.</p>
            </div>
            <div className="p-8 border border-white/10 hover:border-gallery-gold transition-colors duration-500 group">
                <h3 className="text-xl font-serif text-white group-hover:text-gallery-gold mb-4 uppercase tracking-widest transition-colors">Vision</h3>
                <p className="text-white/60 text-sm font-light">To inspire the future generations.</p>
            </div>
            <div className="p-8 border border-white/10 hover:border-gallery-gold transition-colors duration-500 group">
                <h3 className="text-xl font-serif text-white group-hover:text-gallery-gold mb-4 uppercase tracking-widest transition-colors">Values</h3>
                <p className="text-white/60 text-sm font-light">Integrity, Innovation, & Silence.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;