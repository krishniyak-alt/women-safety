import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Radio, Activity, Map, Lock, Users, Video, Eye, Watch, Smartphone, MessageSquare, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureCard = ({ icon: Icon, title, description, tag }) => (
  <motion.div 
    whileHover={{ scale: 1.04, y: -6 }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    className="glass-card p-6 flex flex-col gap-4 relative overflow-hidden group border-white/5 hover:border-safe/50 transition-colors"
  >
    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
      <Icon size={80} />
    </div>
    <div className="w-12 h-12 rounded-xl bg-safe/10 flex items-center justify-center text-safe mb-2">
      <Icon size={24} />
    </div>
    <div className="flex items-center gap-2">
      <h3 className="text-xl font-display">{title}</h3>
      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/50 uppercase tracking-wider">{tag}</span>
    </div>
    <p className="text-sm text-surface/60 leading-relaxed">{description}</p>
  </motion.div>
);

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const features = [
    { icon: Radio, title: "Silent AI Distress", tag: "ML + VOICE", description: "Background listening detects panic keywords and triggers silent alerts." },
    { icon: Activity, title: "Behavior Safety Score", tag: "AI + GPS", description: "Real-time analysis of your movement patterns to predict potential risks." },
    { icon: Map, title: "Smart Route Navigation", tag: "GPS + AI", description: "Find the safest path home based on crime data, lighting, and crowd density." },
    { icon: Smartphone, title: "Fake Call & Monitor", tag: "AUDIO + CAM", description: "Trigger a realistic fake call to deter threats while recording evidence." },
    { icon: Users, title: "Community Shield", tag: "REAL-TIME", description: "Anonymously alert nearby verified community members when in danger." },
    { icon: Video, title: "Auto Evidence Collector", tag: "CLOUD", description: "Automatic cloud recording of audio and video during high-level alerts." },
    { icon: Eye, title: "Shadow Mode", tag: "ML + GPS", description: "Detects if you're being followed by analyzing repetitive path overlaps." },
    { icon: Watch, title: "Wearable Integration", tag: "IOT", description: "Sync with smartwatches to monitor heart rate spikes and gesture SOS." },
    { icon: Lock, title: "Safe Zone Mapping", tag: "COMMUNITY", description: "Crowdsourced maps highlighting well-lit areas and safety hubs." },
    { icon: Zap, title: "Multi-Level Alerts", tag: "AI + SMS", description: "Escalating response from SMS notifications to emergency services." },
    { icon: MessageSquare, title: "AI Safety Companion", tag: "NLP + LLM", description: "Conversational AI that checks in on you and provides safety advice." },
    { icon: Radio, title: "Offline Emergency", tag: "BLUETOOTH", description: "Mesh network and SMS fallback when cellular data is unavailable." }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        {/* Animated Radar Rings */}
        <div className="absolute inset-0 flex items-center justify-center -z-10">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ 
                scale: [0.5, 2.5], 
                opacity: [0, 0.2, 0] 
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                delay: i * 1.3,
                ease: "linear" 
              }}
              className="absolute w-[400px] h-[400px] border border-safe rounded-full"
            />
          ))}
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-4xl"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-display font-extrabold mb-6 tracking-tight"
          >
            Invisible Shield. <br />
            <span className="text-safe">Instant Response.</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-surface/70 mb-10 max-w-2xl mx-auto font-body"
          >
            The world's first AI-powered personal safety platform that predicts danger 
            before it happens. Your ultimate protection, reimagined.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth" className="px-8 py-4 bg-accent text-white rounded-full font-bold hover:bg-accent/90 transition-all shadow-lg shadow-accent/20">
              Get Protected
            </Link>
            <button className="px-8 py-4 border border-safe text-safe rounded-full font-bold hover:bg-safe/10 transition-all">
              See How It Works
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Shield */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="mt-20 text-safe opacity-20"
        >
          <Shield size={120} strokeWidth={1} />
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display mb-4">Tactical Safety Features</h2>
          <p className="text-surface/50">Military-grade protection powered by advanced machine learning.</p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} />
          ))}
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h4 className="text-4xl font-display text-safe mb-2">2.4M+</h4>
            <p className="text-xs uppercase tracking-widest text-surface/40 font-bold">Alerts Handled</p>
          </div>
          <div>
            <h4 className="text-4xl font-display text-accent mb-2">99.2%</h4>
            <p className="text-xs uppercase tracking-widest text-surface/40 font-bold">Response Rate</p>
          </div>
          <div>
            <h4 className="text-4xl font-display text-white mb-2">140</h4>
            <p className="text-xs uppercase tracking-widest text-surface/40 font-bold">Cities Covered</p>
          </div>
          <div>
            <h4 className="text-4xl font-display text-safe mb-2">&lt; 3s</h4>
            <p className="text-xs uppercase tracking-widest text-surface/40 font-bold">Response Time</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
