'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

// Dynamic imports to avoid SSR issues with Leaflet
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false });

export type Monument = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  state: string;
  type: string;
};

interface MapProps {
  monuments: Monument[];
}

export default function Map({ monuments }: MapProps) {
  const [isClient, setIsClient] = useState(false);
  const [L, setL] = useState<any>(null);
  const [markerIcon, setMarkerIcon] = useState<any>(null);

  useEffect(() => {
    setIsClient(true);
    
    // Dynamically import Leaflet to avoid SSR issues
    import('leaflet').then((leaflet) => {
      setL(leaflet.default);
      
      // Fix default icon issues
      const L = leaflet.default;
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: '/images/marker-icon-2x.png',
        iconUrl: '/images/marker-icon.png',
        shadowUrl: '/images/marker-shadow.png',
      });

      // Create custom marker icon
      const customIcon = new L.Icon({
        iconUrl: 'data:image/svg+xml;base64,' + btoa(`
          <svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 0C8.477 0 4 4.477 4 10c0 7.5 10 22 10 22s10-14.5 10-22C24 4.477 19.523 0 14 0z" fill="#EC407A"/>
            <circle cx="14" cy="10" r="4" fill="#fff"/>
          </svg>
        `),
        iconSize: [28, 36],
        iconAnchor: [14, 36],
        popupAnchor: [0, -36]
      });
      
      setMarkerIcon(customIcon);
    });
  }, []);

  if (!isClient || !L || !markerIcon) {
    return (
      <div className="w-full h-[70vh] rounded-lg bg-slate-200 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-slate-500" />
          <p className="text-slate-600">Loading interactive map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[70vh] rounded-lg overflow-hidden shadow-xl border border-slate-200">
      <MapContainer 
        center={[22.9734, 78.6569]} 
        zoom={5} 
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {monuments.map((monument) => (
          <Marker 
            position={[monument.lat, monument.lng]} 
            key={monument.id} 
            icon={markerIcon}
          >
            <Popup closeButton={true} className="custom-popup">
              <div className="min-w-[200px] p-2">
                <div className="font-semibold text-slate-900 mb-2">{monument.name}</div>
                <div className="text-sm text-slate-600 mb-3">
                  <div>{monument.state}</div>
                  <div className="text-xs mt-1 px-2 py-1 bg-heritage-gradient text-white rounded-full inline-block">
                    {monument.type}
                  </div>
                </div>
                <div className="flex gap-2">
                  <a 
                    href={`/monument/${monument.id}`} 
                    className="flex-1 text-center text-sm bg-heritage-gradient text-white px-3 py-2 rounded-lg hover:opacity-90 transition-opacity duration-200 font-medium"
                  >
                    Explore
                  </a>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}