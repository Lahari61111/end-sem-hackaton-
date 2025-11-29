import React, { useState, useEffect } from 'react';
import { AuthView, User } from '../types';
import { X, Mail, Lock, User as UserIcon } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  initialView: AuthView;
  onClose: () => void;
  onLogin: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, initialView, onClose, onLogin }) => {
  const [view, setView] = useState<AuthView>(initialView);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setView(initialView);
    setError('');
    setUsername('');
    setEmail('');
    setPassword('');
  }, [initialView, isOpen]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return false;
    }
    if (view === AuthView.SIGNUP && !username) {
        setError('Username is required.');
        return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validate()) return;

    if (view === AuthView.SIGNUP) {
      const newUser: User = { username, email };
      localStorage.setItem(`user_${email}`, JSON.stringify({ ...newUser, password }));
      onLogin(newUser);
      onClose();
    } else {
      const storedUserStr = localStorage.getItem(`user_${email}`);
      if (storedUserStr) {
        const storedUser = JSON.parse(storedUserStr);
        if (storedUser.password === password) {
          onLogin({ username: storedUser.username, email: storedUser.email });
          onClose();
        } else {
          setError('Invalid password.');
        }
      } else {
        if (email === 'demo@art.com' && password === 'password') {
             onLogin({ username: 'Art Lover', email });
             onClose();
        } else {
            setError('Account does not exist. Please sign up.');
        }
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div className="relative glass-panel rounded-none shadow-2xl w-full max-w-md p-8 overflow-hidden animate-slide-up border border-gallery-gold/30">
        <button onClick={onClose} className="absolute top-4 right-4 text-white hover:text-gallery-gold transition-colors">
          <X size={24} />
        </button>

        <h2 className="text-3xl font-serif text-gold-shim text-center mb-6 tracking-widest uppercase">
          {view === AuthView.LOGIN ? 'Access' : 'Register'}
        </h2>

        {error && (
            <div className="bg-red-900/20 border border-red-500/40 text-red-200 text-sm p-3 mb-4 font-medium backdrop-blur-md">
                {error}
            </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {view === AuthView.SIGNUP && (
            <div className="space-y-2">
              <label className="text-xs text-gallery-gold ml-1 font-bold uppercase tracking-wider">Username</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-3 text-gallery-gold" size={18} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 p-3 pl-10 text-white placeholder-white/20 focus:border-gallery-gold focus:ring-0 focus:outline-none transition-all"
                  placeholder="IDENTITY"
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs text-gallery-gold ml-1 font-bold uppercase tracking-wider">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gallery-gold" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/50 border border-white/10 p-3 pl-10 text-white placeholder-white/20 focus:border-gallery-gold focus:ring-0 focus:outline-none transition-all"
                placeholder="ADDRESS"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-gallery-gold ml-1 font-bold uppercase tracking-wider">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gallery-gold" size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/50 border border-white/10 p-3 pl-10 text-white placeholder-white/20 focus:border-gallery-gold focus:ring-0 focus:outline-none transition-all"
                placeholder="••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gallery-gold text-black hover:bg-gallery-gold-light font-bold py-3 mt-6 transition-all uppercase tracking-[0.2em] text-sm shadow-lg hover:shadow-gallery-gold/20"
          >
            {view === AuthView.LOGIN ? 'Enter' : 'Join'}
          </button>
        </form>

        <div className="mt-8 text-center text-white/60 text-xs tracking-wider">
          {view === AuthView.LOGIN ? (
            <>
              NO ACCOUNT?{' '}
              <button onClick={() => setView(AuthView.SIGNUP)} className="text-gallery-gold font-bold hover:underline ml-2">
                CREATE ONE
              </button>
            </>
          ) : (
            <>
              ALREADY A MEMBER?{' '}
              <button onClick={() => setView(AuthView.LOGIN)} className="text-gallery-gold font-bold hover:underline ml-2">
                LOGIN
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;