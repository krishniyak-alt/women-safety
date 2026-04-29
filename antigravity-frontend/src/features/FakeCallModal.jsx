import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, PhoneOff, User, Settings, Volume2 } from 'lucide-react';
import { useFakeCall } from '../hooks/useFakeCall';

const FakeCallModal = () => {
  const { 
    isCalling, isAnswered, callerName, setCallerName, 
    startFakeCall, answerCall, endCall 
  } = useFakeCall();
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display mb-2">Tactical De-escalation</h1>
        <p className="text-surface/50 text-sm">Simulate incoming calls to deter potential threats</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Trigger Card */}
        <div className="glass-card p-10 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center text-surface/20 mb-6">
            <Phone size={32} />
          </div>
          <h3 className="text-xl font-display mb-4">Initialize Fake Call</h3>
          <p className="text-sm text-surface/40 mb-8">
            Trigger a realistic call simulation with synthesized responses.
          </p>
          <button
            onClick={startFakeCall}
            className="w-full py-4 bg-safe text-primary rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-safe/90 transition-all"
          >
            Start Call Protocol
          </button>
        </div>

        {/* Settings Card */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-surface/40 mb-6">
            <Settings size={14} />
            Call Configuration
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-[10px] uppercase font-bold text-surface/30 block mb-2">Caller Identity</label>
              <input
                type="text"
                value={callerName}
                onChange={(e) => setCallerName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs focus:border-safe/50 focus:outline-none transition-colors"
              />
            </div>
            <div className="p-4 bg-white/5 rounded-xl">
              <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-safe mb-2">
                <Volume2 size={12} />
                AI Voice Active
              </div>
              <p className="text-[10px] text-surface/40 leading-relaxed">
                Using local neural engine to simulate realistic conversation patterns.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full Screen Call Overlay */}
      <AnimatePresence>
        {isCalling && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary flex flex-col items-center justify-between py-24 px-8"
          >
            <div className="text-center space-y-4">
              <motion.div
                animate={!isAnswered ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center text-white mx-auto"
              >
                <User size={48} />
              </motion.div>
              <div>
                <h2 className="text-3xl font-display">{callerName}</h2>
                <p className="text-safe text-sm font-bold tracking-widest uppercase mt-2">
                  {isAnswered ? 'Active Call' : 'AntiGravity Safety Call'}
                </p>
              </div>
            </div>

            {isAnswered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <div className="flex items-center gap-2 text-accent animate-pulse mb-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Live Monitoring Active</span>
                </div>
                <p className="text-surface/40 text-xs italic">"Hey! I'm just checking in..."</p>
              </motion.div>
            )}

            <div className="flex gap-12">
              {!isAnswered ? (
                <>
                  <button
                    onClick={endCall}
                    className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white shadow-lg shadow-accent/20"
                  >
                    <PhoneOff size={24} />
                  </button>
                  <button
                    onClick={answerCall}
                    className="w-16 h-16 bg-safe rounded-full flex items-center justify-center text-primary shadow-lg shadow-safe/20 animate-bounce"
                  >
                    <Phone size={24} />
                  </button>
                </>
              ) : (
                <button
                  onClick={endCall}
                  className="w-20 h-20 bg-accent rounded-full flex items-center justify-center text-white shadow-lg shadow-accent/20"
                >
                  <PhoneOff size={32} />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FakeCallModal;
