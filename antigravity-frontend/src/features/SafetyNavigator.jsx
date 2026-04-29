import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation, MapPin, Shield, Search, Info } from 'lucide-react';
import { useRouteAnalysis } from '../hooks/useRouteAnalysis';
import L from 'leaflet';

// Fix for default marker icons in Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const RecenterMap = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    if (coords) map.setView(coords, 15);
  }, [coords, map]);
  return null;
};

const SafetyNavigator = () => {
  const [destination, setDestination] = useState('');
  const { route, isLoading, error, getSafeRoute } = useRouteAnalysis();
  const [currentPos, setCurrentPos] = useState([28.6139, 77.2090]); // Default Delhi

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setCurrentPos([pos.coords.latitude, pos.coords.longitude]),
      (err) => console.error(err)
    );
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    // In a real app, we'd geocode the destination string
    // Here we simulate a destination for the demo
    const mockDest = { lat: 28.6328, lng: 77.2197, address: destination };
    const mockOrigin = { lat: currentPos[0], lng: currentPos[1], address: 'Current Location' };
    
    await getSafeRoute(mockOrigin, mockDest);
  };

  const getSegmentColor = (score) => {
    if (score > 75) return '#2EC4B6'; // Teal (Safe)
    if (score > 50) return '#F4A261'; // Amber (Caution)
    return '#E63946'; // Scarlet (Danger)
  };

  return (
    <div className="p-8 h-[calc(100vh-80px)] flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display mb-2">Safe Route Navigator</h1>
          <p className="text-surface/50 text-sm">AI-analyzed paths avoiding high-risk zones</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
        {/* Sidebar Controls */}
        <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
          <div className="glass-card p-6">
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-surface/30" size={16} />
                <input
                  type="text"
                  placeholder="Where to?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs focus:border-safe/50 focus:outline-none transition-colors"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-safe text-primary py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-safe/90 transition-all disabled:opacity-50"
              >
                {isLoading ? 'Analyzing...' : 'Generate Safe Route'}
                <Navigation size={14} />
              </button>
            </form>
          </div>

          <AnimatePresence>
            {route && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-6 space-y-6 flex-1 overflow-y-auto"
              >
                <div className="flex items-center justify-between pb-4 border-b border-white/5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-surface/40">Safety Rating</span>
                  <span className="text-xl font-display text-safe">{route.totalSafetyRating}%</span>
                </div>

                <div className="space-y-4">
                  {[
                    { label: 'Crime Risk', val: route.crimeRiskScore, color: 'bg-safe' },
                    { label: 'Lighting', val: route.lightingScore, color: 'bg-safe' },
                    { label: 'Crowd Density', val: route.crowdScore, color: 'bg-safe' }
                  ].map((stat, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-[10px] uppercase font-bold tracking-tighter">
                        <span className="text-surface/40">{stat.label}</span>
                        <span>{stat.val}/100</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full ${stat.color} w-[${stat.val}%]`} style={{ width: `${stat.val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white/5 p-4 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-safe">
                    <Shield size={14} />
                    Verified Safe Path
                  </div>
                  <p className="text-[10px] text-surface/40 leading-relaxed">
                    This route maximizes well-lit streets and community presence.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Map Area */}
        <div className="flex-1 glass-card overflow-hidden relative border-white/5 min-h-[400px]">
          <MapContainer 
            center={currentPos} 
            zoom={13} 
            style={{ height: '100%', width: '100%', filter: 'invert(100%) hue-rotate(180deg) brightness(0.6) contrast(0.9)' }}
            zoomControl={false}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={currentPos}>
              <Popup>You are here</Popup>
            </Marker>
            
            {route && (
              <>
                <Polyline 
                  positions={route.suggestedPath.map(p => [p.lat, p.lng])} 
                  pathOptions={{ color: '#2EC4B6', weight: 5, opacity: 0.8 }}
                />
                <Marker position={[route.destination.lat, route.destination.lng]}>
                  <Popup>Destination</Popup>
                </Marker>
                <RecenterMap coords={currentPos} />
              </>
            )}
          </MapContainer>
          
          <div className="absolute top-4 right-4 z-[400] flex flex-col gap-2">
            <button className="w-10 h-10 bg-primary/80 backdrop-blur-md border border-white/10 rounded-xl flex items-center justify-center text-surface hover:bg-white/10">
              <Search size={18} />
            </button>
            <button className="w-10 h-10 bg-primary/80 backdrop-blur-md border border-white/10 rounded-xl flex items-center justify-center text-surface hover:bg-white/10">
              <Info size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyNavigator;
