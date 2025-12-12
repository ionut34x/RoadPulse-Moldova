import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface LiveMapProps {
  trucks?: any[];
  height?: string;
}

const LiveMap: React.FC<LiveMapProps> = ({ trucks = [], height = '400px' }) => {
  const [truckPositions, setTruckPositions] = useState([
    {
      id: 1,
      name: 'Truck TR-001',
      driver: 'Ion Popescu',
      position: [47.0105, 28.8638], // Chișinău
      status: 'active',
      speed: 65,
      destination: 'București'
    },
    {
      id: 2,
      name: 'Truck TR-002',
      driver: 'Maria Ionescu',
      position: [44.4268, 26.1025], // București
      status: 'loading',
      speed: 0,
      destination: 'Timișoara'
    },
    {
      id: 3,
      name: 'Truck TR-003',
      driver: 'Andrei Lupu',
      position: [46.7712, 23.6236], // Cluj-Napoca
      status: 'active',
      speed: 72,
      destination: 'Constanța'
    }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTruckPositions(prev => prev.map(truck => {
        if (truck.status === 'active') {
          // Simulate movement
          const newLat = truck.position[0] + (Math.random() - 0.5) * 0.01;
          const newLng = truck.position[1] + (Math.random() - 0.5) * 0.01;
          return {
            ...truck,
            position: [newLat, newLng],
            speed: Math.floor(Math.random() * 30) + 50
          };
        }
        return truck;
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'active': return '#10B981';
      case 'loading': return '#F59E0B';
      case 'maintenance': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const createCustomIcon = (status: string) => {
    const color = getMarkerColor(status);
    const svgString = `
      <svg width="25" height="25" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12.5" cy="12.5" r="10" fill="${color}" stroke="white" stroke-width="2"/>
        <text x="12.5" y="17" text-anchor="middle" fill="white" font-size="12" font-weight="bold">🚛</text>
      </svg>
    `;
    
    return new Icon({
      iconUrl: `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svgString)))}`,
      iconSize: [25, 25],
      iconAnchor: [12.5, 12.5],
    });
  };

  return (
    <div style={{ height, width: '100%' }} className="rounded-lg overflow-hidden">
      <MapContainer
        center={[45.9432, 24.9668]} // Romania center
        zoom={7}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {truckPositions.map((truck) => (
          <Marker
            key={truck.id}
            position={truck.position as [number, number]}
            icon={createCustomIcon(truck.status)}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-slate-800">{truck.name}</h3>
                <p className="text-sm text-slate-600">Șofer: {truck.driver}</p>
                <p className="text-sm text-slate-600">Status: 
                  <span className={`ml-1 px-2 py-1 rounded text-xs ${
                    truck.status === 'active' ? 'bg-green-100 text-green-800' :
                    truck.status === 'loading' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {truck.status}
                  </span>
                </p>
                <p className="text-sm text-slate-600">Viteză: {truck.speed} km/h</p>
                <p className="text-sm text-slate-600">Destinație: {truck.destination}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default LiveMap;