import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Menu, X, User, Bell } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import useUserStore from '../../store/useUserStore';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, logout, user } = useUserStore();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Community', path: '/dashboard/community' },
    { name: 'Safety Map', path: '/dashboard/route' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-primary/80 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-safe flex items-center justify-center rounded-xl rotate-3 group-hover:rotate-0 transition-transform">
            <Shield className="text-primary fill-current" size={24} />
          </div>
          <span className="text-xl font-display font-extrabold tracking-tighter">ANTIGRAVITY</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {isAuthenticated && navLinks.map(link => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                location.pathname === link.path ? 'text-safe' : 'text-surface/60 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <button className="text-surface/60 hover:text-white transition-colors relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full" />
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                <div className="text-right">
                  <p className="text-xs font-bold leading-none">{user?.name}</p>
                  <button onClick={logout} className="text-[10px] text-accent font-bold uppercase tracking-tighter hover:underline">Log Out</button>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <User size={16} />
                </div>
              </div>
            </div>
          ) : (
            <Link to="/auth" className="px-6 py-2 bg-white text-primary rounded-full text-sm font-bold hover:bg-safe transition-colors">
              Secure Access
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-primary border-b border-white/5 overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-6">
              {isAuthenticated ? (
                <>
                  {navLinks.map(link => (
                    <Link 
                      key={link.path} 
                      to={link.path} 
                      onClick={() => setIsMenuOpen(false)}
                      className="text-lg font-display"
                    >
                      {link.name}
                    </Link>
                  ))}
                  <button onClick={() => { logout(); setIsMenuOpen(false); }} className="text-accent font-bold text-left">Log Out</button>
                </>
              ) : (
                <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="py-3 bg-white text-primary rounded-xl text-center font-bold">
                  Secure Access
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
