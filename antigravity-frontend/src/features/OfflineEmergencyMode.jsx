import React from 'react';
import { motion } from 'framer-motion';
import { WifiOff, ShieldAlert, Share2, MessageSquare, Zap } from 'lucide-react';
import { useOfflineMode } from '../hooks/useOfflineMode';

const OfflineEmergencyMode = () => {
  const { isOnline, triggerOfflineSOS } = useOfflineMode();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display mb-2">Offline Emergency Protocol</h1>
        <p className="text-surface/50 text-sm">Protection that works even without cellular data</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Status Card */}
        <div className="glass-card p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className={`absolute top-0 left-0 w-full h-1 ${isOnline ? 'bg-safe' : 'bg-amber-500'}`} />
          
          <div className="relative mb-8">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
              isOnline ? 'bg-white/5 text-surface/20' : 'bg-amber-500/20 text-amber-500 animate-pulse'
            }`}>
              <WifiOff size={40} />
            </div>
          </div>

          <h3 className="text-xl font-display mb-2">
            {isOnline ? 'Network Connected' : 'Offline Mode Active'}
          </h3>
          <p className="text-sm text-surface/40 mb-8">
            {isOnline 
              ? 'Standard cloud protection is active. Offline protocols will trigger automatically if signal is lost.' 
              : 'Data connection lost. AntiGravity has switched to local SMS and Bluetooth mesh protocols.'}
          </p>

          <button
            onClick={triggerOfflineSOS}
            className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-all ${
              isOnline 
                ? 'border border-white/10 text-surface/40 cursor-not-allowed' 
                : 'bg-accent text-white shadow-lg shadow-accent/20'
            }`}
          >
            TRIGGER OFFLINE SOS
          </button>
        </div>

        {/* Protocols Card */}
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-surface/30 mb-6">Redundancy Layers</h4>
            <div className="space-y-4">
              {[
                { icon: MessageSquare, label: 'SMS Fallback', status: 'READY', desc: 'Direct encrypted text to trusted contacts.' },
                { icon: Zap, label: 'Bluetooth Mesh', status: 'SCANNING', desc: 'Alerting nearby devices via BLE broadcast.' },
                { icon: Share2, label: 'Local Cache', status: 'SYNCED', desc: 'Last known safe location stored on device.' }
              ].map((p, i) => (
                <div key={i} className="flex items-start gap-4 p-3 bg-white/5 rounded-xl border border-white/5">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-surface/40 shrink-0">
                    <p.icon size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold">{p.label}</span>
                      <span className="text-[8px] font-bold text-safe tracking-widest">{p.status}</span>
                    </div>
                    <p className="text-[10px] text-surface/30">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 border-amber-500/20 bg-amber-500/[0.02]">
            <div className="flex items-start gap-3">
              <ShieldAlert size={16} className="text-amber-500 shrink-0" />
              <p className="text-[10px] text-surface/60 leading-relaxed italic">
                "Offline mode is a fail-safe. It uses low-power radio and SMS to ensure your alert reaches your network regardless of network coverage."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfflineEmergencyMode;
