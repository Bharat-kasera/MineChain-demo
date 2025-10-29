"use client";
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';

interface Truck {
  id: number;
  name: string;
  lat: number;
  lng: number;
  status: string;
  speed: number;
}

// Dynamic import to avoid SSR issues with Leaflet
const MapComponent = dynamic<{ trucks: Truck[] }>(() => import('./MapComponent'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] bg-zinc-800 rounded-xl flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-zinc-400">Loading Map...</p>
      </div>
    </div>
  )
});

export default function TrackingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const trucks = [
    { id: 1, name: "Truck 1 - OD02AB6666", lat: 21.909614, lng: 85.254341, status: "Ignition OFF", speed: 0 },
    { id: 2, name: "Truck 2 - OD02AB7777", lat: 21.909647, lng: 85.254328, status: "Ignition OFF", speed: 0 },
    { id: 3, name: "Truck 3 - OD02AB8888", lat: 21.909685, lng: 85.254342, status: "Ignition OFF", speed: 0 },
    { id: 4, name: "Truck 4 - OD02AB9999", lat: 21.909727, lng: 85.254336, status: "Ignition OFF", speed: 0 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">GPS Tracking</h1>
        <p className="text-zinc-400">Real-time location of your fleet</p>
      </div>

      {/* Map Container */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        {mounted && <MapComponent trucks={trucks} />}
      </div>

      {/* Truck List */}
      <div className="grid gap-4">
        {trucks.map((truck) => (
          <div key={truck.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-amber-500/50 transition-all">
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{truck.name}</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-zinc-500">Coordinates</p>
                      <p className="font-mono text-xs">{truck.lat}, {truck.lng}</p>
                    </div>
                    <div>
                      <p className="text-zinc-500">Status</p>
                      <p className="font-medium text-red-500">{truck.status}</p>
                    </div>
                    <div>
                      <p className="text-zinc-500">Speed</p>
                      <p className="font-medium">{truck.speed} km/h</p>
                    </div>
                    <div>
                      <p className="text-zinc-500">Location</p>
                      <p className="font-medium">Bhubaneswar</p>
                    </div>
                  </div>
                </div>
              </div>
              <span className="px-3 py-1 bg-red-500/20 text-red-500 rounded-full text-xs font-medium">
                PARKED
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

