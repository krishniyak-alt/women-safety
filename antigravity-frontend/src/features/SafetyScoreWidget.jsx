import React from 'react';
import { motion } from 'framer-motion';
import { useSafetyScore } from '../hooks/useSafetyScore';
import { ShieldCheck, TrendingDown, TrendingUp, AlertCircle } from 'lucide-react';

const SafetyScoreWidget = () => {
  const { scoreData, isLoading } = useSafetyScore();

  if (isLoading || !scoreData) return <div className="p-8 text-surface/20">Initializing safety algorithms...</div>;

  const score = scoreData.score || 75;
  const strokeDashoffset = 440 - (440 * score) / 100;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display mb-2">Safety Intelligence</h1>
        <p className="text-surface/50 text-sm">Predictive behavioral risk assessment</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Score Circle */}
        <div className="glass-card p-10 flex flex-col items-center justify-center text-center">
          <div className="relative w-48 h-48 mb-8">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="96" cy="96" r="88"
                className="stroke-white/5 fill-none"
                strokeWidth="12"
              />
              <motion.circle
                cx="96" cy="96" r="88"
                className={`fill-none transition-colors duration-1000 ${
                  score > 70 ? 'stroke-safe' : score > 40 ? 'stroke-amber-500' : 'stroke-accent'
                }`}
                strokeWidth="12"
                strokeDasharray="552.92"
                initial={{ strokeDashoffset: 552.92 }}
                animate={{ strokeDashoffset: 552.92 - (552.92 * score) / 100 }}
                transition={{ duration: 2, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-display font-bold">{score}%</span>
              <span className="text-[10px] uppercase tracking-widest text-surface/40 font-bold">Safety Score</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-safe bg-safe/10 px-4 py-2 rounded-full border border-safe/20">
            <ShieldCheck size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Status: Secure</span>
          </div>
        </div>

        {/* Factors & Recommendation */}
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2 text-surface/40">
              Risk Factors
            </h3>
            <div className="space-y-5">
              {[
                { label: 'Routine Deviation', val: scoreData.factors?.routineDeviation || 15 },
                { label: 'Location Risk', val: scoreData.factors?.locationRisk || 20 },
                { label: 'Time of Day', val: scoreData.factors?.timeRisk || 10 },
                { label: 'Recent Alerts', val: scoreData.factors?.recentAlerts || 5 }
              ].map((f, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] uppercase tracking-wider font-bold">
                    <span className="text-surface/60">{f.label}</span>
                    <span className={f.val > 30 ? 'text-accent' : 'text-surface/40'}>{f.val}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${f.val}%` }}
                      className={`h-full ${f.val > 30 ? 'bg-accent' : 'bg-safe'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 border-safe/20 bg-safe/[0.02]">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-safe/10 flex items-center justify-center text-safe shrink-0">
                <AlertCircle size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-1">AI Recommendation</h4>
                <p className="text-sm text-surface/60 leading-relaxed italic">
                  "{scoreData.recommendation || 'Your current movement patterns are consistent with established routines. Maintain awareness.'}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyScoreWidget;
