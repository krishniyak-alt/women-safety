import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, ShieldOff, Zap, ShieldCheck } from 'lucide-react';
import useAlertStore from '../../store/useAlertStore';

const AlertOverlay = () => {
  const { activeAlert, alertLevel, resolveAlert, escalateAlert } = useAlertStore();
  const [timeLeft, setTimeLeft] = useState(300);

  useEffect(() => {
    let timer;
    if (activeAlert && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [activeAlert, timeLeft]);

  if (!activeAlert) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-primary/95 backdrop-blur-xl"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="max-w-md w-full glass-card p-10 border-accent/30 text-center relative overflow-hidden"
        >
          {/* Pulsing Background */}
          <div className="absolute inset-0 -z-10 bg-accent/5 animate-pulse" />
          
          <div className="w-20 h-20 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-8">
            <AlertCircle size={40} className="animate-bounce" />
          </div>

          <h2 className="text-3xl font-display font-extrabold mb-2 uppercase tracking-tighter text-accent">
            Emergency Triggered
          </h2>
          <p className="text-surface/60 text-sm mb-8 leading-relaxed">
            Level {alertLevel} tactical alert is active. Trusted contacts and nearby community members are being notified.
          </p>

          <div className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-surface/40 text-left">
                Escalating to Level {Math.min(alertLevel + 1, 3)} in
              </span>
              <span className="text-xs font-bold text-accent">
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: '100%' }}
                animate={{ width: `${(timeLeft / 300) * 100}%` }}
                className="h-full bg-accent"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={resolveAlert}
              className="w-full py-4 bg-safe text-primary rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-safe/90 transition-all"
            >
              <ShieldCheck size={18} />
              I'm Safe (Resolve)
            </button>
            <button
              onClick={() => escalateAlert(Math.min(alertLevel + 1, 3), 'User manual override')}
              disabled={alertLevel === 3}
              className="w-full py-4 border border-white/10 text-surface/60 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-white/10 hover:text-surface transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Manually Escalate
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AlertOverlay;
