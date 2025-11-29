import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, AuthView } from '../types';
import { Menu, X, User as UserIcon, LogOut } from 'lucide-react';

interface NavbarProps {
  user: User | null;
  onOpenAuth: (view: AuthView) => void;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onOpenAuth, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Artists', path: '/artists' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleMobileClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-serif font-bold text-white tracking-[0.2em] hover:text-gallery-gold transition-colors duration-300">
              THE ART GALLERY
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {user && navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-none text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                    isActive(link.path)
                      ? 'text-gallery-gold border-b-2 border-gallery-gold'
                      : 'text-white/60 hover:text-gallery-gold'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:block">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gallery-gold text-sm flex items-center gap-2 font-medium border border-gallery-gold/20 px-3 py-1 rounded-full">
                  <UserIcon size={16} /> {user.username}
                </span>
                <button
                  onClick={onLogout}
                  className="bg-transparent border border-white/30 hover:border-gallery-gold hover:text-gallery-gold text-white px-4 py-2 rounded-full transition-all flex items-center gap-2 font-bold text-xs uppercase tracking-widest"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => onOpenAuth(AuthView.LOGIN)}
                className="bg-gallery-gold text-black hover:bg-gallery-gold-light font-bold py-2 px-8 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] uppercase text-xs tracking-widest"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gallery-gold hover:bg-white/10 focus:outline-none"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-panel border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {user && navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={handleMobileClick}
                className="text-white hover:text-gallery-gold hover:bg-white/10 block px-3 py-2 text-base font-bold uppercase tracking-wider"
              >
                {link.name}
              </Link>
            ))}
            {!user ? (
              <button
                onClick={() => {
                   onOpenAuth(AuthView.LOGIN);
                   setIsMenuOpen(false);
                }}
                className="w-full text-left text-black block px-3 py-2 text-base font-bold bg-gallery-gold uppercase tracking-wider"
              >
                Login
              </button>
            ) : (
               <button
                onClick={() => {
                   onLogout();
                   setIsMenuOpen(false);
                }}
                className="w-full text-left text-gallery-gold block px-3 py-2 text-base font-bold bg-red-900/20 border border-red-900/50 uppercase tracking-wider"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;