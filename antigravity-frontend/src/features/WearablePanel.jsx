import React from 'react';
import { motion } from 'framer-motion';
import { Watch, Heart, Bluetooth, ShieldAlert, Zap } from 'lucide-react';
import { useHeartRate } from '../hooks/useHeartRate';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const WearablePanel = () => {
  const { isConnected, heartRate, isMonitoring, connect } = useHeartRate();

  // Simulated chart data
  const data = Array(20).fill(0).map((_, i) => ({ value: 70 + Math.random() * 30 }));

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display mb-2">Wearable Integration</h1>
        <p className="text-surface/50 text-sm">Biometric syncing and IoT emergency gestures</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Connection Status */}
        <div className="glass-card p-10 flex flex-col items-center justify-center text-center">
          <div className="relative mb-8">
            <motion.div
              animate={isMonitoring ? { scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] } : {}}
              transition={{ duration: 0.8, repeat: Infinity }}
              className={`absolute inset-0 rounded-full ${isConnected ? 'bg-safe' : 'bg-white/5'}`}
            />
            <div className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all ${
              isConnected ? 'bg-safe text-primary' : 'bg-white/5 text-surface/20'
            }`}>
              <Bluetooth size={40} />
            </div>
          </div>

          <h3 className="text-xl font-display mb-2">
            {isConnected ? 'Device Linked' : 'No Active Device'}
          </h3>
          <p className="text-sm text-surface/40 mb-8">
            Connect your smartwatch or safety ring via Bluetooth Low Energy.
          </p>

          {!isConnected && (
            <button
              onClick={connect}
              className="w-full py-4 bg-safe text-primary rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-safe/90 transition-all"
            >
              Initialize Pairing
            </button>
          )}

          {isConnected && (
            <div className="flex items-center gap-2 text-safe text-xs font-bold uppercase tracking-widest">
              <Zap size={14} className="animate-pulse" />
              Real-time Sync Active
            </div>
          )}
        </div>

        {/* Biometrics Card */}
        <div className="glass-card p-6 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Heart size={20} className="text-accent" />
              <span className="text-sm font-bold uppercase tracking-widest">Biometrics</span>
            </div>
            <div className="text-[10px] font-bold text-surface/30 uppercase tracking-tighter">
              BPM Live
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center">
            <motion.div 
              key={heartRate}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-7xl font-display font-extrabold text-white mb-2"
            >
              {heartRate || '--'}
            </motion.div>
            <span className="text-[10px] uppercase tracking-widest text-surface/40 font-bold mb-8">Beats Per Minute</span>
            
            <div className="w-full h-24 opacity-30">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <Area type="monotone" dataKey="value" stroke="#E63946" fill="#E63946" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-6 p-4 bg-accent/5 border border-accent/20 rounded-xl flex items-start gap-3">
            <ShieldAlert size={16} className="text-accent shrink-0" />
            <p className="text-[10px] text-surface/60 leading-relaxed">
              System will auto-trigger Level 2 SOS if heart rate exceeds <span className="text-accent font-bold">155 BPM</span> for more than 10 seconds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WearablePanel;
