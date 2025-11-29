import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Artists from './pages/Artists';
import About from './pages/About';
import Contact from './pages/Contact';
import { User, AuthView } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authView, setAuthView] = useState<AuthView>(AuthView.LOGIN);
  const [isLoading, setIsLoading] = useState(true);

  // Persistence check on mount
  useEffect(() => {
    // In a real app, this would validate a token
    // For this demo, we check if we have an "active session" flag or similar
    // We'll rely on memory state for the session, but localStorage for the 'DB'
    setIsLoading(false);
  }, []);

  const handleOpenAuth = (view: AuthView) => {
    setAuthView(view);
    setIsAuthOpen(true);
  };

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (isLoading) return <div className="h-screen w-full flex items-center justify-center text-gallery-gold bg-black">Loading...</div>;

  return (
    <Router>
      <div className="min-h-screen text-white font-sans selection:bg-gallery-gold selection:text-black">
        <Navbar 
          user={user} 
          onOpenAuth={handleOpenAuth} 
          onLogout={handleLogout} 
        />
        
        <Routes>
          <Route 
            path="/" 
            element={
              user ? <Navigate to="/home" /> : <Welcome onOpenAuth={handleOpenAuth} />
            } 
          />
          <Route 
            path="/home" 
            element={
              user ? <Home user={user} /> : <Navigate to="/" />
            } 
          />
          <Route 
            path="/gallery" 
            element={
              user ? <Gallery /> : <Navigate to="/" />
            } 
          />
          <Route 
            path="/artists" 
            element={
              user ? <Artists /> : <Navigate to="/" />
            } 
          />
          <Route 
            path="/about" 
            element={
              user ? <About /> : <Navigate to="/" />
            } 
          />
          <Route 
            path="/contact" 
            element={
              user ? <Contact /> : <Navigate to="/" />
            } 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        <AuthModal 
          isOpen={isAuthOpen}
          initialView={authView}
          onClose={() => setIsAuthOpen(false)}
          onLogin={handleLogin}
        />
      </div>
    </Router>
  );
}

export default App;