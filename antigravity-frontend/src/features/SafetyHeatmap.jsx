import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Circle, Popup } from 'react-leaflet';
import { motion } from 'framer-motion';
import { Map as MapIcon, Shield, AlertTriangle, Lightbulb, Filter } from 'lucide-react';
import axios from 'axios';

const SafetyHeatmap = () => {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHeatmap = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/community/heatmap`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        setReports(res.data.data);
      } catch (err) {
        console.error('Heatmap fetch failed:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchHeatmap();
  }, []);

  const getReportColor = (type) => {
    switch (type) {
      case 'well_lit': return '#2EC4B6';
      case 'safe_zone': return '#2EC4B6';
      case 'unsafe_area': return '#E63946';
      case 'harassment': return '#E63946';
      case 'crowd_alert': return '#F4A261';
      default: return '#94A3B8';
    }
  };

  const filteredReports = filter === 'all' ? reports : reports.filter(r => {
    if (filter === 'safe') return r.type === 'well_lit' || r.type === 'safe_zone';
    if (filter === 'danger') return r.type === 'unsafe_area' || r.type === 'harassment';
    return true;
  });

  return (
    <div className="p-8 h-[calc(100vh-80px)] flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display mb-2">Safety Heatmap</h1>
          <p className="text-surface/50 text-sm">Visualizing crowdsourced risk and safety data</p>
        </div>
        
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
          {[
            { id: 'all', label: 'All', icon: MapIcon },
            { id: 'safe', label: 'Safe', icon: Shield },
            { id: 'danger', label: 'Danger', icon: AlertTriangle }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                filter === btn.id ? 'bg-white/10 text-white' : 'text-surface/30 hover:text-surface/60'
              }`}
            >
              <btn.icon size={12} />
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 glass-card overflow-hidden relative border-white/5">
        <MapContainer 
          center={[28.6139, 77.2090]} 
          zoom={13} 
          style={{ height: '100%', width: '100%', filter: 'invert(100%) hue-rotate(180deg) brightness(0.6) contrast(0.9)' }}
          zoomControl={false}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          
          {filteredReports.map((report, i) => (
            <Circle
              key={i}
              center={[report.location.coordinates[1], report.location.coordinates[0]]}
              radius={100}
              pathOptions={{ 
                color: getReportColor(report.type), 
                fillColor: getReportColor(report.type), 
                fillOpacity: 0.3,
                weight: 1
              }}
            >
              <Popup>
                <div className="p-2 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">{report.type.replace('_', ' ')}</p>
                  <p className="text-[10px] text-primary/70">{report.description}</p>
                </div>
              </Popup>
            </Circle>
          ))}
        </MapContainer>

        {/* Floating Legend */}
        <div className="absolute top-4 right-4 z-[400] glass-card p-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-safe" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-surface/60">Well Lit / Safe Hubs</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-surface/60">Risk Zones / Harassment</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-orange-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-surface/60">Crowd Alerts</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyHeatmap;
