import React, { useState, useEffect } from 'react';
import { SupabaseClient } from '@supabase/supabase-js';
import { User } from '@supabase/supabase-js';
import { 
  MapPin, 
  Clock, 
  Fuel, 
  DollarSign,
  Navigation,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Truck
} from 'lucide-react';
import LiveMap from '../Maps/LiveMap';
import InteractiveCharts from '../Charts/InteractiveCharts';
import RouteGenerator from '../Routes/RouteGenerator';
import ProfileComponent from '../Profile/ProfileComponent';
import ChatSupport from '../Chat/ChatSupport';
import SettingsComponent from '../Settings/SettingsComponent';

interface DriverDashboardProps {
  activeTab: string;
  supabase: SupabaseClient;
  user: User;
}

const DriverDashboard: React.FC<DriverDashboardProps> = ({ activeTab, supabase, user }) => {
  const [currentTrip, setCurrentTrip] = useState<any>(null);
  const [todayStats, setTodayStats] = useState({
    miles: 0,
    hours: 0,
    fuel: 0,
    earnings: 0,
  });

  useEffect(() => {
    fetchDriverData();
  }, []);

  const fetchDriverData = async () => {
    // Simulate current trip data
    setCurrentTrip({
      id: 1,
      origin: 'Chișinău, Moldova',
      destination: 'București, România',
      distance: 450,
      progress: 42,
      nextStop: 'Focșani, România',
      estimatedArrival: '2024-01-15 14:30',
      cargoType: 'Electronice',
      weight: '22,000 kg'
    });

    setTodayStats({
      miles: 320,
      hours: 7.5,
      fuel: 85.4,
      earnings: 890,
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'routes':
        return <RouteGenerator />;
      case 'profile':
        return <ProfileComponent user={user} supabase={supabase} />;
      case 'settings':
        return <SettingsComponent supabase={supabase} />;
      case 'chat':
        return <ChatSupport />;
      default:
        return renderOverview();
    }
  };
  const renderTripsView = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">My Trips</h2>
        <p className="text-blue-100">Manage your current and upcoming trips</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {[
            { id: 1, from: 'Chișinău, Moldova', to: 'București, România', status: 'Active', progress: 65, eta: '4h 30m' },
            { id: 2, from: 'București, România', to: 'Cluj-Napoca, România', status: 'Scheduled', progress: 0, eta: 'Mâine 8:00 AM' },
            { id: 3, from: 'Iași, România', to: 'Timișoara, România', status: 'Completed', progress: 100, eta: 'Livrat' }
          ].map(trip => (
            <div key={trip.id} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Trip #{trip.id}</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  trip.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                  trip.status === 'Scheduled' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                  'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                }`}>
                  {trip.status}
                </span>
              </div>
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-slate-600 dark:text-slate-400">{trip.from}</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600 dark:text-slate-400">{trip.to}</span>
              </div>
              {trip.status === 'Active' && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Progress</span>
                    <span className="text-sm font-medium text-slate-800 dark:text-white">{trip.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full transition-all duration-300" style={{ width: `${trip.progress}%` }}></div>
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">ETA: {trip.eta}</span>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-sm hover:bg-blue-200 dark:hover:bg-blue-900/30 transition-colors">
                    View Details
                  </button>
                  {trip.status === 'Active' && (
                    <button className="px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg text-sm hover:bg-green-200 dark:hover:bg-green-900/30 transition-colors">
                      Update Status
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Trip Statistics</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">Total Trips</span>
                <span className="font-semibold text-slate-800 dark:text-white">156</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">This Month</span>
                <span className="font-semibold text-slate-800 dark:text-white">23</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">On Time Rate</span>
                <span className="font-semibold text-green-600 dark:text-green-400">94.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFuelView = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Fuel Management</h2>
        <p className="text-orange-100">Track fuel consumption and costs</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Today's Fuel</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">85.4 gal</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
              <Fuel className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Fuel Cost</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">$342.50</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
              <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Efficiency</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">6.8 MPG</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
              <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
      </div>
      
      <InteractiveCharts type="fuel" title="Fuel Consumption Trends" height={300} />
    </div>
  );


  const renderOverview = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Driver Dashboard</h1>
        <p className="opacity-90">Welcome back! Here's your current status and today's progress.</p>
      </div>

      {/* Current Trip */}
      {currentTrip && (
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Current Trip</h3>
            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 rounded-full text-sm font-medium">
              In Transit
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Navigation className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Route</p>
                  <p className="font-medium text-slate-800 dark:text-white">
                    {currentTrip.origin} → {currentTrip.destination}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <MapPin className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Next Stop</p>
                  <p className="font-medium text-slate-800 dark:text-white">{currentTrip.nextStop}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">ETA</p>
                  <p className="font-medium text-slate-800 dark:text-white">
                    {new Date(currentTrip.estimatedArrival).toLocaleDateString()} at{' '}
                    {new Date(currentTrip.estimatedArrival).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Progress</p>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-slate-200 dark:bg-slate-600 rounded-full h-3">
                    <div 
                      className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${currentTrip.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-slate-800 dark:text-white">{currentTrip.progress}%</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                  {Math.round((currentTrip.distance * currentTrip.progress) / 100)} / {currentTrip.distance} miles
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Cargo</p>
                  <p className="font-medium text-slate-800 dark:text-white">{currentTrip.cargoType}</p>
                </div>
                <div className="text-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Weight</p>
                  <p className="font-medium text-slate-800 dark:text-white">{currentTrip.weight}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Driver Route Map */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">My Current Route</h3>
        <LiveMap height="300px" />
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Miles Driven</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{todayStats.miles}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
              <Navigation className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Hours Driven</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{todayStats.hours}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
              <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Fuel Used</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{todayStats.fuel}</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
              <Fuel className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Gallons</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Earnings</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">${todayStats.earnings}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
              <DollarSign className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Today</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-colors">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              <span className="font-medium text-green-800 dark:text-green-300">Update Location</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-colors">
              <Fuel className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="font-medium text-blue-800 dark:text-blue-300">Log Fuel Stop</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-lg transition-colors">
              <AlertCircle className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <span className="font-medium text-purple-800 dark:text-purple-300">Report Issue</span>
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Truck Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Truck className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                <span className="text-slate-800 dark:text-white">Engine</span>
              </div>
              <span className="px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 text-sm rounded-full">
                Good
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Fuel className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                <span className="text-slate-800 dark:text-white">Fuel Level</span>
              </div>
              <span className="px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 text-sm rounded-full">
                75%
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <AlertCircle className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                <span className="text-slate-800 dark:text-white">Maintenance</span>
              </div>
              <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-400 text-sm rounded-full">
                Due Soon
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Driver Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <InteractiveCharts type="trips" title="My Trips This Month" height={250} />
        <InteractiveCharts type="fuel" title="Fuel Efficiency" height={250} />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {renderContent()}
    </div>
  );
};

export default DriverDashboard;
