import React, { useState } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet';
import { AlertTriangle, CheckCircle, Navigation, Clock, Fuel } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

interface Route {
  id: number;
  name: string;
  distance: string;
  duration: string;
  compatible: boolean;
  warnings: string[];
  restrictions: string[];
  coordinates: [number, number][];
  fuelCost: string;
  tollCost: string;
}

const RouteGenerator: React.FC = () => {
  const [routes, setRoutes] = useState<Route[]>([
    {
      id: 1,
      name: "Fastest Route",
      distance: "450 km",
      duration: "5h 30m",
      compatible: false,
      warnings: ["Low bridge at km 245 - Height limit 4.2m"],
      restrictions: ["Bridge height limit 4.2m", "Not suitable for trucks over 4.2m height"],
      coordinates: [[44.4268, 26.1025], [45.2, 25.5], [46.7712, 23.6236]],
      fuelCost: "€180",
      tollCost: "€45"
    },
    {
      id: 2,
      name: "Truck-Friendly Route",
      distance: "485 km", 
      duration: "6h 15m",
      compatible: true,
      warnings: [],
      restrictions: [],
      coordinates: [[44.4268, 26.1025], [45.0, 24.8], [45.8, 24.2], [46.7712, 23.6236]],
      fuelCost: "€195",
      tollCost: "€38"
    },
    {
      id: 3,
      name: "Economic Route",
      distance: "520 km",
      duration: "7h 00m",
      compatible: true,
      warnings: ["Longer route but lower fuel consumption"],
      restrictions: [],
      coordinates: [[44.4268, 26.1025], [44.8, 25.2], [45.5, 24.5], [46.7712, 23.6236]],
      fuelCost: "€175",
      tollCost: "€25"
    }
  ]);

  const [selectedRoute, setSelectedRoute] = useState<number>(2);
  const [truckSpecs] = useState({
    height: 4.5, // meters
    weight: 42000, // kg
    length: 16.5 // meters
  });

  const getRouteColor = (route: Route) => {
    if (!route.compatible) return '#EF4444'; // red
    if (route.warnings.length > 0) return '#F59E0B'; // orange
    return '#10B981'; // green
  };

  const truckStops = [
    { id: 1, name: "OMV Truck Stop", lat: 44.8, lng: 25.2, facilities: ["fuel", "restrooms", "food"] },
    { id: 2, name: "Petrom Station", lat: 45.5, lng: 24.5, facilities: ["fuel", "restrooms", "showers"] },
    { id: 3, name: "Rompetrol Complex", lat: 46.2, lng: 23.8, facilities: ["fuel", "restrooms", "food", "showers", "parking"] }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Smart Route Generator</h2>
        <p className="text-slate-600 dark:text-slate-400">AI-powered routing with truck-specific restrictions</p>
      </div>

      {/* Truck Specifications */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Current Truck Specifications</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <p className="text-sm text-slate-600 dark:text-slate-400">Height</p>
            <p className="text-xl font-bold text-slate-800 dark:text-white">{truckSpecs.height}m</p>
          </div>
          <div className="text-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <p className="text-sm text-slate-600 dark:text-slate-400">Weight</p>
            <p className="text-xl font-bold text-slate-800 dark:text-white">{truckSpecs.weight}kg</p>
          </div>
          <div className="text-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <p className="text-sm text-slate-600 dark:text-slate-400">Length</p>
            <p className="text-xl font-bold text-slate-800 dark:text-white">{truckSpecs.length}m</p>
          </div>
        </div>
      </div>

      {/* Route Options */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {routes.map((route) => (
          <div
            key={route.id}
            className={`bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm cursor-pointer transition-all duration-200 border-2 ${
              selectedRoute === route.id 
                ? 'border-blue-500 shadow-lg' 
                : 'border-transparent hover:border-slate-300 dark:hover:border-slate-600'
            }`}
            onClick={() => setSelectedRoute(route.id)}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white">{route.name}</h3>
              {route.compatible ? (
                <CheckCircle className="w-6 h-6 text-green-500" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-red-500" />
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">Distance</span>
                <span className="font-medium text-slate-800 dark:text-white">{route.distance}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">Duration</span>
                <span className="font-medium text-slate-800 dark:text-white">{route.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">Fuel Cost</span>
                <span className="font-medium text-slate-800 dark:text-white">{route.fuelCost}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">Tolls</span>
                <span className="font-medium text-slate-800 dark:text-white">{route.tollCost}</span>
              </div>
            </div>

            {/* Warnings */}
            {route.warnings.length > 0 && (
              <div className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                  <div>
                    {route.warnings.map((warning, index) => (
                      <p key={index} className="text-sm text-orange-800 dark:text-orange-300">
                        {warning}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Restrictions */}
            {route.restrictions.length > 0 && (
              <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <div>
                    {route.restrictions.map((restriction, index) => (
                      <p key={index} className="text-sm text-red-800 dark:text-red-300">
                        {restriction}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {route.compatible && route.warnings.length === 0 && (
              <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <p className="text-sm text-green-800 dark:text-green-300">
                    Fully compatible with your truck
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Map */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Route Visualization</h3>
        <div style={{ height: '500px', width: '100%' }} className="rounded-lg overflow-hidden">
          <MapContainer
            center={[45.2, 24.8]}
            zoom={7}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors'
            />
            
            {/* Route Lines */}
            {routes.map((route) => (
              <Polyline
                key={route.id}
                positions={route.coordinates}
                color={getRouteColor(route)}
                weight={selectedRoute === route.id ? 6 : 3}
                opacity={selectedRoute === route.id ? 1 : 0.6}
              />
            ))}

            {/* Truck Stops */}
            {truckStops.map((stop) => (
              <Marker key={stop.id} position={[stop.lat, stop.lng]}>
                <Popup>
                  <div className="p-2">
                    <h4 className="font-bold text-slate-800">{stop.name}</h4>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {stop.facilities.map((facility) => (
                        <span
                          key={facility}
                          className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                        >
                          {facility}
                        </span>
                      ))}
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <button 
          onClick={() => alert('Navigation started! GPS coordinates sent to your mobile device. Follow the blue route on your dashboard.')}
          className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
        >
          <Navigation className="w-5 h-5" />
          <span>Start Navigation</span>
        </button>
        <button 
          onClick={() => alert('Route saved successfully! You can find it in your saved routes.')}
          className="px-6 py-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium transition-colors"
        >
          Save Route
        </button>
      </div>
    </div>
  );
};

export default RouteGenerator;