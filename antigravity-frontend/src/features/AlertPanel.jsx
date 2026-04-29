import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle, Clock, Users, Phone, Zap, Activity } from 'lucide-react';
import useAlertStore from '../store/useAlertStore';

const AlertPanel = () => {
  const { activeAlert, alertLevel, triggerAlert, escalateAlert, resolveAlert, isLoading } = useAlertStore();
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds

  useEffect(() => {
    let timer;
    if (activeAlert && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [activeAlert, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTrigger = async (level) => {
    // In a real app, we'd get actual GPS
    const mockLocation = { 
      lat: 28.6139, 
      lng: 77.2090, 
      address: 'Connaught Place, New Delhi' 
    };
    await triggerAlert(level, 'manual', mockLocation);
    setTimeLeft(300);
  };

  const getStatusColor = () => {
    if (alertLevel === 1) return 'text-safe';
    if (alertLevel === 2) return 'text-amber-500';
    if (alertLevel === 3) return 'text-accent';
    return 'text-surface/40';
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display mb-2">Emergency Response Hub</h1>
          <p className="text-surface/50 text-sm">Real-time tactical alert management system</p>
        </div>
        <div className={`px-4 py-2 rounded-full border border-white/10 flex items-center gap-2 ${getStatusColor()}`}>
          <Zap size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">
            {activeAlert ? `Level ${alertLevel} Active` : 'System Idle'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Main Control Card */}
        <div className="glass-card p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <AnimatePresence mode='wait'>
            {!activeAlert ? (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-surface/20">
                  <Shield size={48} />
                </div>
                <h3 className="text-xl font-display">No Active Alerts</h3>
                <button
                  onClick={() => handleTrigger(1)}
                  disabled={isLoading}
                  className="px-10 py-4 bg-accent text-white rounded-full font-bold shadow-lg shadow-accent/20 hover:scale-105 transition-transform"
                >
                  TRIGGER SOS
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="active"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8 w-full"
              >
                <div className="relative">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`text-8xl font-display font-extrabold ${getStatusColor()}`}
                  >
                    {alertLevel}
                  </motion.div>
                  <div className="text-xs uppercase tracking-[0.2em] font-bold text-surface/40 mt-2">Alert Level</div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest text-surface/30">
                    <span>Next Escalation</span>
                    <span>{formatTime(timeLeft)}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: '100%' }}
                      animate={{ width: `${(timeLeft / 300) * 100}%` }}
                      className={`h-full ${alertLevel === 3 ? 'bg-accent' : 'bg-safe'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => escalateAlert(Math.min(alertLevel + 1, 3), 'User manual escalation')}
                    disabled={alertLevel === 3}
                    className="py-4 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/5 transition-colors disabled:opacity-30"
                  >
                    Escalate
                  </button>
                  <button
                    onClick={resolveAlert}
                    className="py-4 bg-safe text-primary rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-safe/90 transition-colors"
                  >
                    I'm Safe
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Activity Feed */}
        <div className="glass-card p-6 flex flex-col">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
            <Activity size={16} className="text-safe" />
            Tactical Feed
          </h3>
          <div className="space-y-4 flex-1 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
            {!activeAlert ? (
              <div className="h-full flex items-center justify-center text-surface/20 text-xs italic">
                Awaiting mission signal...
              </div>
            ) : (
              <>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-safe/10 flex items-center justify-center text-safe shrink-0">
                    <Zap size={14} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Level {alertLevel} Triggered</p>
                    <p className="text-[10px] text-surface/40">Manual trigger • Just now</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-surface/30 shrink-0">
                    <Phone size={14} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Notifying Trusted Contacts</p>
                    <p className="text-[10px] text-surface/40">SMS dispatching in progress...</p>
                  </div>
                </div>
              </>
            )}
          </div>
          
          <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-xl font-display text-safe">3</div>
              <div className="text-[10px] uppercase tracking-widest text-surface/40 font-bold">Contacts</div>
            </div>
            <div className="text-center border-l border-white/5">
              <div className="text-xl font-display text-accent">Active</div>
              <div className="text-[10px] uppercase tracking-widest text-surface/40 font-bold">Protocol</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertPanel;
