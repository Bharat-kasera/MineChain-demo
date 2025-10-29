"use client";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface Truck {
  id: number;
  name: string;
  lat: number;
  lng: number;
  status: string;
  speed: number;
}

interface MapComponentProps {
  trucks: Truck[];
}

// Create custom truck icon
const createTruckIcon = () => {
  return L.divIcon({
    className: 'custom-truck-marker',
    html: `
      <div class="relative">
        <div class="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shadow-xl border-4 border-amber-600 animate-pulse">
          <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
            <path d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
          </svg>
        </div>
      </div>
    `,
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -24],
  });
};

export default function MapComponent({ trucks }: MapComponentProps) {
  // Center of all trucks (average coordinates)
  const center: [number, number] = [21.90965, 85.254334];
  
  // Spread trucks slightly for better visibility (demo purposes)
  const spreadTrucks = trucks.map((truck, index) => ({
    ...truck,
    lat: truck.lat + (index === 0 ? -0.00015 : index === 1 ? 0.00015 : index === 2 ? -0.00015 : 0.00015),
    lng: truck.lng + (index === 0 ? -0.00015 : index === 1 ? 0.00015 : index === 2 ? 0.00015 : -0.00015),
  }));

  return (
    <div className="relative w-full h-[600px]">
      <MapContainer
        center={center}
        zoom={17}
        scrollWheelZoom={true}
        className="w-full h-full z-0"
        style={{ background: '#1a1a1a' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {spreadTrucks.map((truck) => (
          <Marker
            key={truck.id}
            position={[truck.lat, truck.lng]}
            icon={createTruckIcon()}
          >
            <Popup className="custom-popup">
              <div className="p-2 min-w-[200px]">
                <h3 className="font-bold text-lg mb-2 text-amber-600">{truck.name}</h3>
                <div className="space-y-1 text-sm">
                  <p><span className="font-semibold">Status:</span> <span className="text-red-600">{truck.status}</span></p>
                  <p><span className="font-semibold">Speed:</span> {truck.speed} km/h</p>
                  <p className="text-xs text-gray-600 mt-2">
                    <span className="font-semibold">Original Coordinates:</span><br/>
                    {trucks[truck.id - 1].lat.toFixed(6)}°N, {trucks[truck.id - 1].lng.toFixed(6)}°E
                  </p>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Overlay Controls - Fixed positioning */}
      <div className="absolute top-4 left-4 bg-black/90 backdrop-blur-sm border border-zinc-700 rounded-lg px-4 py-2 z-[1000] pointer-events-none shadow-xl">
        <p className="text-sm font-semibold text-white whitespace-nowrap">Bhubaneswar, Odisha</p>
        <p className="text-xs text-zinc-400 whitespace-nowrap">Live GPS Tracking</p>
      </div>

      {/* <div className="absolute top-4 right-4 bg-black/90 backdrop-blur-sm border border-zinc-700 rounded-lg px-4 py-3 z-[1000] pointer-events-none shadow-xl">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-zinc-300 font-semibold whitespace-nowrap">Active Trucks (4)</span>
        </div>
      </div> */}

      <style jsx global>{`
        .leaflet-container {
          font-family: inherit;
        }
        
        .custom-truck-marker {
          background: transparent !important;
          border: none !important;
        }
        
        .leaflet-popup-content-wrapper {
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        }
        
        .leaflet-popup-tip {
          background: white;
        }
        
        .leaflet-control-container {
          pointer-events: none;
        }
        
        .leaflet-control-container > * {
          pointer-events: auto;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}

