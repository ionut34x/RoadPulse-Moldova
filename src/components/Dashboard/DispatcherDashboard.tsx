import React, { useState, useEffect } from 'react';
import { SupabaseClient, User } from '@supabase/supabase-js';
import { 
  MapPin, 
  Truck, 
  Clock, 
  Route,
  Navigation,
  Users,
  AlertTriangle
} from 'lucide-react';
import LiveMap from '../Maps/LiveMap';
import InteractiveCharts from '../Charts/InteractiveCharts';
import RouteGenerator from '../Routes/RouteGenerator';
import ReportsComponent from '../Reports/ReportsComponent';
import SettingsComponent from '../Settings/SettingsComponent';
import ChatSupport from '../Chat/ChatSupport';
import ProfileComponent from '../Profile/ProfileComponent';

interface DispatcherDashboardProps {
  activeTab: string;
  supabase: SupabaseClient;
  user: User;
}

const DispatcherDashboard: React.FC<DispatcherDashboardProps> = ({ activeTab, supabase, user }) => {
  const [activeTrips, setActiveTrips] = useState([]);
  const [availableDrivers, setAvailableDrivers] = useState([]);

  useEffect(() => {
    fetchDispatchData();
  }, []);

  const fetchDispatchData = async () => {
    // Simulate data
    setActiveTrips([
      { id: 1, driver: 'Ion Popescu', origin: 'Chișinău', destination: 'București', progress: 65, eta: '4h 30m' },
      { id: 2, driver: 'Maria Ionescu', origin: 'București', destination: 'Cluj-Napoca', progress: 25, eta: '5h 15m' },
      { id: 3, driver: 'Andrei Lupu', origin: 'Iași', destination: 'Timișoara', progress: 90, eta: '45m' },
    ]);

    setAvailableDrivers([
      { id: 1, name: 'Vasile Rusu', location: 'Chișinău, Moldova', status: 'Available', hours: 6.5 },
      { id: 2, name: 'Elena Marin', location: 'Iași, România', status: 'Available', hours: 8.0 },
      { id: 3, name: 'Mihai Pavel', location: 'Cluj-Napoca, România', status: 'Break', hours: 4.2 },
    ]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'routes':
        return <RouteGenerator />;
      case 'reports':
        return <ReportsComponent supabase={supabase} />;
      case 'settings':
        return <SettingsComponent supabase={supabase} />;
      case 'profile':
        return <ProfileComponent user={user} supabase={supabase} />;
      case 'chat':
        return <ChatSupport />;
      default:
        return renderOverview();
    }
  };
  const renderDispatchView = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Dispatch Center</h2>
        <p className="text-purple-100">Assign and manage trips efficiently</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Create New Trip</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Origin" className="px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white" />
              <input type="text" placeholder="Destination" className="px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white" />
            </div>
            <select className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white">
              <option>Select Driver</option>
              <option>Ion Popescu</option>
              <option>Maria Ionescu</option>
              <option>Andrei Lupu</option>
            </select>
            <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
              Create Trip
            </button>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Available Drivers</h3>
          <div className="space-y-3">
            {availableDrivers.map(driver => (
              <div key={driver.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{driver.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 dark:text-white">{driver.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{driver.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    driver.status === 'Available' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      : 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
                  }`}>
                    {driver.status}
                  </span>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{driver.hours}h driven</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderDriversView = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Driver Management</h2>
        <p className="text-green-100">Monitor driver performance and availability</p>
      </div>
      
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white">All Drivers</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-700">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Driver</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Status</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Location</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Hours</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Performance</th>
              </tr>
            </thead>
            <tbody>
              {availableDrivers.map(driver => (
                <tr key={driver.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">{driver.name[0]}</span>
                      </div>
                      <span className="font-medium text-slate-800 dark:text-white">{driver.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 text-sm rounded-full font-medium ${
                      driver.status === 'Available' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                        : 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
                    }`}>
                      {driver.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-800 dark:text-white">{driver.location}</td>
                  <td className="py-4 px-6 text-slate-800 dark:text-white">{driver.hours}h</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                      <span className="text-sm text-slate-600 dark:text-slate-400">85%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderTrackingView = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Live Tracking</h2>
        <p className="text-indigo-100">Real-time fleet monitoring and GPS tracking</p>
      </div>
      
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Fleet Map</h3>
        <LiveMap height="500px" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <h4 className="font-semibold text-slate-800 dark:text-white mb-4">Active Vehicles</h4>
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">18</div>
          <p className="text-sm text-slate-600 dark:text-slate-400">Currently on road</p>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <h4 className="font-semibold text-slate-800 dark:text-white mb-4">Average Speed</h4>
          <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">65 mph</div>
          <p className="text-sm text-slate-600 dark:text-slate-400">Fleet average</p>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <h4 className="font-semibold text-slate-800 dark:text-white mb-4">Alerts</h4>
          <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">2</div>
          <p className="text-sm text-slate-600 dark:text-slate-400">Require attention</p>
        </div>
      </div>
    </div>
  );


  const renderOverview = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Dispatch Control Center</h1>
        <p className="opacity-90">Monitor and manage all active routes and drivers.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Trips</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{activeTrips.length}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
              <Route className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Available Drivers</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{availableDrivers.filter(d => d.status === 'Available').length}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
              <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">On Time</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">94%</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
              <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Alerts</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">2</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
              <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Active Trips Map */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Live Tracking</h3>
        <LiveMap height="400px" />
      </div>

      {/* Active Trips Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Active Trips</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400">Driver</th>
                <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400">Route</th>
                <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400">Progress</th>
                <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400">ETA</th>
                <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {activeTrips.map((trip: any) => (
                <tr key={trip.id} className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">{trip.driver[0]}</span>
                      </div>
                      <span className="font-medium text-slate-800 dark:text-white">{trip.driver}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-800 dark:text-white">{trip.origin}</span>
                      <Navigation className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-800 dark:text-white">{trip.destination}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${trip.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-slate-600 dark:text-slate-400">{trip.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-800 dark:text-white">{trip.eta}</td>
                  <td className="py-3 px-4">
                    <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
                      Track
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dispatch Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <InteractiveCharts type="trips" title="Daily Dispatches" height={250} />
        <InteractiveCharts type="expenses" title="Operational Costs" height={250} />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {renderContent()}
    </div>
  );
};

export default DispatcherDashboard;
