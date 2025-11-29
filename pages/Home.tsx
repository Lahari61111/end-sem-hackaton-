import React from 'react';
import { Link } from 'react-router-dom';
import { Palette, Users, Info, Mail } from 'lucide-react';
import { User } from '../types';

interface HomeProps {
  user: User;
}

const Home: React.FC<HomeProps> = ({ user }) => {
  const categories = [
    { 
      name: 'The Gallery', 
      path: '/gallery', 
      icon: <Palette size={32} />, 
      desc: 'Curated collection.',
      img: 'https://picsum.photos/600/400?random=1',
      color: 'from-gray-900 to-black'
    },
    { 
      name: 'Artists', 
      path: '/artists', 
      icon: <Users size={32} />, 
      desc: 'The Visionaries.',
      img: 'https://picsum.photos/600/400?random=2',
      color: 'from-gray-900 to-black'
    },
    { 
      name: 'About Us', 
      path: '/about', 
      icon: <Info size={32} />, 
      desc: 'Our mission.',
      img: 'https://picsum.photos/600/400?random=3',
      color: 'from-gray-900 to-black'
    },
    { 
      name: 'Contact', 
      path: '/contact', 
      icon: <Mail size={32} />, 
      desc: 'AI Curator.',
      img: 'https://picsum.photos/600/400?random=4',
      color: 'from-gray-900 to-black'
    },
  ];

  return (
    <div className="pt-24 px-4 pb-12 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 animate-fade-in text-center md:text-left p-8 border-b border-gallery-gold/20">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-2 tracking-wide">
            WELCOME, <span className="font-light text-gallery-gold">{user.username.toUpperCase()}</span>.
          </h1>
          <p className="text-xl text-white/50 font-light tracking-widest mt-4">EXPLORE THE GOLDEN ARCHIVES.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, idx) => (
            <Link 
              key={idx} 
              to={cat.path}
              className="group relative h-72 overflow-hidden border border-white/10 transition-all duration-500 hover:border-gallery-gold"
            >
              {/* Background Image */}
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 opacity-40 group-hover:opacity-80 grayscale group-hover:grayscale-0" 
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-90 mix-blend-multiply group-hover:opacity-60 transition-opacity duration-500`}></div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                <div className="bg-transparent border border-gallery-gold/50 p-4 rounded-full mb-6 transform group-hover:scale-110 transition-transform duration-500 text-gallery-gold group-hover:bg-gallery-gold group-hover:text-black">
                  {cat.icon}
                </div>
                <h2 className="text-3xl font-serif text-white mb-2 tracking-[0.2em] uppercase group-hover:text-gallery-gold transition-colors">{cat.name}</h2>
                <p className="text-white/70 text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {cat.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;