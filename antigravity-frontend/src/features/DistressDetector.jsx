import React from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff, Zap, ShieldAlert, Activity } from 'lucide-react';
import { useDistressDetection } from '../hooks/useDistressDetection';

const DistressDetector = () => {
  const { isListening, detectedKeyword, isShaking, startListening, stopListening } = useDistressDetection();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display mb-2">AI Distress Monitor</h1>
        <p className="text-surface/50 text-sm">Real-time acoustic and motion threat detection</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Voice Control */}
        <div className="glass-card p-8 flex flex-col items-center justify-center text-center">
          <div className="relative mb-6">
            <motion.div
              animate={isListening ? { scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
              className={`absolute inset-0 rounded-full ${isListening ? 'bg-safe' : 'bg-white/5'}`}
            />
            <div className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-colors ${
              isListening ? 'bg-safe text-primary' : 'bg-white/5 text-surface/20'
            }`}>
              {isListening ? <Mic size={32} /> : <MicOff size={32} />}
            </div>
          </div>

          <h3 className="text-xl font-display mb-2">Voice Recognition</h3>
          <p className="text-sm text-surface/40 mb-8">
            {isListening ? 'AI is listening for distress keywords...' : 'Voice monitoring is currently inactive.'}
          </p>

          <button
            onClick={isListening ? stopListening : startListening}
            className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-all ${
              isListening 
                ? 'border border-accent text-accent hover:bg-accent/10' 
                : 'bg-safe text-primary hover:bg-safe/90'
            }`}
          >
            {isListening ? 'Stop Monitoring' : 'Start Monitoring'}
          </button>

          {detectedKeyword && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-xl w-full"
            >
              <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-wider">
                <ShieldAlert size={14} />
                Trigger Word: "{detectedKeyword}"
              </div>
            </motion.div>
          )}
        </div>

        {/* Motion & Status */}
        <div className="space-y-6">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Activity size={20} className="text-safe" />
                <span className="text-sm font-bold uppercase tracking-widest">Sensors</span>
              </div>
              <div className={`w-2 h-2 rounded-full ${isListening ? 'bg-safe animate-pulse' : 'bg-white/10'}`} />
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                <span className="text-xs text-surface/60">Acoustic Engine</span>
                <span className={`text-[10px] font-bold px-2 py-1 rounded ${isListening ? 'bg-safe/20 text-safe' : 'bg-white/10 text-surface/40'}`}>
                  {isListening ? 'ACTIVE' : 'IDLE'}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                <span className="text-xs text-surface/60">Shake Detection</span>
                <span className={`text-[10px] font-bold px-2 py-1 rounded ${isShaking ? 'bg-accent/20 text-accent' : 'bg-safe/20 text-safe'}`}>
                  {isShaking ? 'TRIGGERED' : 'ARMED'}
                </span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 bg-accent/5 border-accent/20">
            <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Emergency Keywords</h4>
            <p className="text-[10px] text-surface/40 leading-relaxed">
              AntiGravity is trained to recognize: "help", "stop", "leave me alone", "no please", "let me go".
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DistressDetector;
