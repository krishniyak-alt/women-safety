import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';
import useUserStore from '../store/useUserStore';
import { useNavigate } from 'react-router-dom';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', password: ''
  });
  const { login, register, isLoading, error } = useUserStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLogin) {
      await login(formData.email, formData.password);
    } else {
      await register(formData);
    }
    if (useUserStore.getState().isAuthenticated) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-safe/5 rounded-full blur-[100px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full glass-card p-8 md:p-10"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-safe/20 rounded-2xl flex items-center justify-center text-safe mx-auto mb-4">
            <Shield size={32} />
          </div>
          <h2 className="text-3xl font-display mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-surface/50 text-sm">{isLogin ? 'Enter your tactical credentials' : 'Join the elite protection network'}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode='wait'>
            {!isLogin && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4"
              >
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-surface/30" size={18} />
                  <input
                    type="text"
                    placeholder="Full Name"
                    required={!isLogin}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-safe/50 focus:outline-none transition-colors"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-surface/30" size={18} />
                  <input
                    type="tel"
                    placeholder="Emergency Phone"
                    required={!isLogin}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-safe/50 focus:outline-none transition-colors"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-surface/30" size={18} />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-safe/50 focus:outline-none transition-colors"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-surface/30" size={18} />
            <input
              type="password"
              placeholder="Security Password"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-safe/50 focus:outline-none transition-colors"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          {error && <p className="text-accent text-xs font-bold text-center">{error}</p>}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-safe text-primary py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-safe/90 transition-all disabled:opacity-50"
          >
            {isLoading ? 'Processing...' : (isLogin ? 'Initialize Session' : 'Register Shield')}
            <ArrowRight size={18} />
          </button>

          {import.meta.env.VITE_DEMO_MODE === 'true' && (
            <button
              type="button"
              onClick={() => {
                useUserStore.getState().demoLogin();
                navigate('/dashboard');
              }}
              className="w-full border border-white/10 text-surface/60 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all mt-2"
            >
              Quick Access (Demo Mode)
            </button>
          )}
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-surface/40">
            {isLogin ? "Don't have an account?" : "Already protected?"}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-safe font-bold hover:underline ml-1"
            >
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
