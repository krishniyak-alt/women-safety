import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ShieldAlert, Phone, MapPin, Search } from 'lucide-react';
import { useShadowDetection } from '../hooks/useShadowDetection';

const ShadowModePanel = () => {
  // Simulated location history for demo
  const mockHistory = Array(20).fill({ lat: 28.6139, lng: 77.2090 });
  const { isBeingFollowed, confidence, isAnalyzing, analyzeShadow } = useShadowDetection(mockHistory);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display mb-2">Shadow Mode</h1>
        <p className="text-surface/50 text-sm">Advanced ML stalking and following detection</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Detection Status */}
        <div className="glass-card p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className={`absolute top-0 left-0 w-full h-1 ${isBeingFollowed ? 'bg-accent' : 'bg-safe'}`} />
          
          <div className="relative mb-8">
            <motion.div
              animate={isAnalyzing ? { rotate: 360 } : {}}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className={`w-24 h-24 rounded-full border-2 border-dashed flex items-center justify-center ${
                isBeingFollowed ? 'border-accent text-accent' : 'border-white/10 text-surface/20'
              }`}
            >
              <Eye size={40} />
            </motion.div>
            {isBeingFollowed && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white"
              >
                <ShieldAlert size={16} />
              </motion.div>
            )}
          </div>

          <h3 className="text-xl font-display mb-2">
            {isBeingFollowed ? 'Tail Detected' : 'No Threats Identified'}
          </h3>
          <p className="text-sm text-surface/40 mb-8">
            {isBeingFollowed 
              ? 'AI has identified a persistent following pattern. Initialize safety protocol.' 
              : 'Background path analysis is active. Currently no suspicious patterns found.'}
          </p>

          <button
            onClick={analyzeShadow}
            disabled={isAnalyzing}
            className="w-full py-4 bg-white/5 border border-white/10 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
          >
            {isAnalyzing ? 'Analyzing Path...' : 'Refresh Analysis'}
          </button>
        </div>

        {/* Action Panel */}
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-surface/30 mb-4">Confidence Level</h4>
            <div className="flex items-end gap-2 mb-2">
              <span className={`text-4xl font-display font-bold ${isBeingFollowed ? 'text-accent' : 'text-safe'}`}>
                {Math.round(confidence * 100)}%
              </span>
              <span className="text-[10px] text-surface/40 mb-1">PROBABILITY</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${confidence * 100}%` }}
                className={`h-full ${isBeingFollowed ? 'bg-accent' : 'bg-safe'}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button className="glass-card p-4 flex items-center justify-between group hover:border-safe/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-safe/10 flex items-center justify-center text-safe">
                  <MapPin size={20} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold uppercase">Find Safe Zone</p>
                  <p className="text-[10px] text-surface/40">Route to nearest police or hub</p>
                </div>
              </div>
              <Search size={16} className="text-surface/20 group-hover:text-safe" />
            </button>

            <button className="glass-card p-4 flex items-center justify-between group hover:border-accent/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                  <Phone size={20} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold uppercase">Emergency Contact</p>
                  <p className="text-[10px] text-surface/40">Direct line to primary guardian</p>
                </div>
              </div>
              <Search size={16} className="text-surface/20 group-hover:text-accent" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShadowModePanel;
