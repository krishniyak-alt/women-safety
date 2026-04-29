import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, ShieldCheck, AlertCircle, MapPin } from 'lucide-react';
import axios from 'axios';

const CommunityShield = () => {
  const [nearbyMembers, setNearbyMembers] = useState([]);
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPos, setCurrentPos] = useState([28.6139, 77.2090]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [membersRes, reportsRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/api/community/nearby?lat=${currentPos[0]}&lng=${currentPos[1]}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          }),
          axios.get(`${import.meta.env.VITE_API_URL}/api/community/heatmap`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          })
        ]);
        setNearbyMembers(membersRes.data.data);
        setReports(reportsRes.data.data);
      } catch (err) {
        console.error('Community data fetch failed:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [currentPos]);

  return (
    <div className="p-8 h-[calc(100vh-80px)] flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display mb-2">Community Shield</h1>
          <p className="text-surface/50 text-sm">Real-time protective network of verified members</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-primary bg-white/10 flex items-center justify-center text-[10px] font-bold">
                M{i}
              </div>
            ))}
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-safe">
            {nearbyMembers.length} Members Nearby
          </span>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
        {/* Map Area */}
        <div className="flex-1 glass-card overflow-hidden relative border-white/5 min-h-[400px]">
          <MapContainer 
            center={currentPos} 
            zoom={14} 
            style={{ height: '100%', width: '100%', filter: 'invert(100%) hue-rotate(180deg) brightness(0.6) contrast(0.9)' }}
            zoomControl={false}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            
            {/* User Position */}
            <CircleMarker 
              center={currentPos} 
              radius={8} 
              pathOptions={{ color: '#2EC4B6', fillColor: '#2EC4B6', fillOpacity: 0.8 }}
            >
              <Popup>You are here</Popup>
            </CircleMarker>

            {/* Nearby Members */}
            {nearbyMembers.map((member, i) => (
              <CircleMarker
                key={i}
                center={[member.lat, member.lng]}
                radius={6}
                pathOptions={{ 
                  color: member.isVerified ? '#2EC4B6' : '#94A3B8', 
                  fillColor: member.isVerified ? '#2EC4B6' : '#94A3B8', 
                  fillOpacity: 0.4 
                }}
              >
                <Popup>Verified Member</Popup>
              </CircleMarker>
            ))}

            {/* Community Reports */}
            {reports.map((report, i) => (
              <CircleMarker
                key={i}
                center={[report.location.coordinates[1], report.location.coordinates[0]]}
                radius={12}
                pathOptions={{ 
                  color: report.type === 'well_lit' ? '#2EC4B6' : '#E63946', 
                  fillColor: report.type === 'well_lit' ? '#2EC4B6' : '#E63946', 
                  fillOpacity: 0.2 
                }}
              >
                <Popup>{report.description}</Popup>
              </CircleMarker>
            ))}
          </MapContainer>

          {/* Map Legend Overlay */}
          <div className="absolute bottom-4 left-4 z-[400] glass-card p-3 space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter text-surface/60">
              <div className="w-2 h-2 rounded-full bg-safe" />
              Verified Member
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter text-surface/60">
              <div className="w-2 h-2 rounded-full bg-accent" />
              Incident Report
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
          <div className="glass-card p-6 bg-safe/5 border-safe/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-safe/20 flex items-center justify-center text-safe">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest">Elite Verified</h4>
                <p className="text-[10px] text-surface/40">You are a trusted member</p>
              </div>
            </div>
            <p className="text-[10px] text-surface/60 leading-relaxed italic">
              "Your presence strengthens the community shield. Nearby members are alerted if you trigger an SOS."
            </p>
          </div>

          <div className="glass-card p-6 flex-1 overflow-y-auto">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
              <AlertCircle size={16} className="text-accent" />
              Recent Alerts
            </h3>
            <div className="space-y-4">
              {reports.slice(0, 3).map((report, i) => (
                <div key={i} className="p-3 bg-white/5 rounded-xl space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-accent">{report.type.replace('_', ' ')}</span>
                    <span className="text-[9px] text-surface/30">2m ago</span>
                  </div>
                  <p className="text-xs text-surface/70 line-clamp-2">{report.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityShield;
