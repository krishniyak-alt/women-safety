import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  AlertCircle, 
  Map as MapIcon, 
  Mic, 
  Activity, 
  Users, 
  Video, 
  Watch, 
  Eye, 
  Settings 
} from 'lucide-react';
import AlertPanel from '../features/AlertPanel';
import DistressDetector from '../features/DistressDetector';
import SafetyScoreWidget from '../features/SafetyScoreWidget';
import SafetyNavigator from '../features/SafetyNavigator';
import FakeCallModal from '../features/FakeCallModal';
import CommunityShield from '../features/CommunityShield';
import EvidenceCollector from '../features/EvidenceCollector';
import ShadowModePanel from '../features/ShadowModePanel';
import WearablePanel from '../features/WearablePanel';
import AICompanion from '../features/AICompanion';
import SafetyHeatmap from '../features/SafetyHeatmap';
import OfflineEmergencyMode from '../features/OfflineEmergencyMode';

const Overview = () => (
  <div className="p-8">
    <h1 className="text-3xl font-display mb-8">System Overview</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="glass-card p-6 h-40 border-safe/20 flex flex-col justify-between">
        <span className="text-sm uppercase tracking-widest text-surface/40">AI Status</span>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-safe rounded-full animate-pulse" />
          <span className="text-2xl font-display">Monitoring Active</span>
        </div>
      </div>
      <div className="glass-card p-6 h-40 border-accent/20 flex flex-col justify-between">
        <span className="text-sm uppercase tracking-widest text-surface/40">Safety Score</span>
        <span className="text-5xl font-display text-safe">88%</span>
      </div>
      <div className="glass-card p-6 h-40 border-white/10 flex flex-col justify-between">
        <span className="text-sm uppercase tracking-widest text-surface/40">Location</span>
        <span className="text-lg font-bold">New Delhi, IN</span>
      </div>
    </div>
  </div>
);

const SidebarItem = ({ icon: Icon, label, path, active }) => (
  <Link to={path}>
    <div className={`flex items-center gap-4 px-6 py-4 transition-all ${
      active ? 'bg-safe/10 text-safe border-r-2 border-safe' : 'text-surface/40 hover:text-surface/80'
    }`}>
      <Icon size={20} />
      <span className="text-sm font-bold uppercase tracking-wider">{label}</span>
    </div>
  </Link>
);

const Dashboard = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
    { icon: AlertCircle, label: 'Alert Panel', path: '/dashboard/alerts' },
    { icon: MapIcon, label: 'Safe Route', path: '/dashboard/route' },
    { icon: Mic, label: 'Distress Monitor', path: '/dashboard/distress' },
    { icon: Activity, label: 'Safety Score', path: '/dashboard/score' },
    { icon: Users, label: 'Community', path: '/dashboard/community' },
    { icon: Video, label: 'Evidence', path: '/dashboard/evidence' },
    { icon: Watch, label: 'Wearable', path: '/dashboard/wearable' },
    { icon: Eye, label: 'Shadow Mode', path: '/dashboard/shadow' },
    { icon: MapIcon, label: 'Safety Heatmap', path: '/dashboard/heatmap' },
    { icon: Settings, label: 'Emergency Mode', path: '/dashboard/settings' },
  ];

  return (
    <div className="flex min-h-screen pt-20">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-primary hidden lg:block fixed h-full">
        <div className="py-8 flex flex-col gap-2">
          {menuItems.map(item => (
            <SidebarItem 
              key={item.path} 
              {...item} 
              active={location.pathname === item.path} 
            />
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 bg-primary/50 min-h-full">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/alerts" element={<AlertPanel />} />
          <Route path="/route" element={<SafetyNavigator />} />
          <Route path="/distress" element={<DistressDetector />} />
          <Route path="/score" element={<SafetyScoreWidget />} />
          <Route path="/community" element={<CommunityShield />} />
          <Route path="/evidence" element={<EvidenceCollector />} />
          <Route path="/wearable" element={<WearablePanel />} />
          <Route path="/shadow" element={<ShadowModePanel />} />
          <Route path="/heatmap" element={<SafetyHeatmap />} />
          <Route path="/settings" element={<OfflineEmergencyMode />} />
        </Routes>
      </main>
      <AICompanion />
    </div>
  );
};

export default Dashboard;
