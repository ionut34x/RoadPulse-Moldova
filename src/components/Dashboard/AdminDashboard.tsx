import React, { useState, useEffect } from 'react';
import { SupabaseClient, User } from '@supabase/supabase-js';
import { 
  Truck, 
  Users, 
  DollarSign, 
  TrendingUp,
  MapPin,
  Fuel,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import FleetManagement from '../Fleet/FleetManagement';
import UserManagement from '../Users/UserManagement';
import Analytics from '../Analytics/Analytics';
import ExpenseManagement from '../Expenses/ExpenseManagement';
import LiveMap from '../Maps/LiveMap';
import InteractiveCharts from '../Charts/InteractiveCharts';
import RouteGenerator from '../Routes/RouteGenerator';
import ReportsComponent from '../Reports/ReportsComponent';
import SettingsComponent from '../Settings/SettingsComponent';
import SecurityPage from '../Security/SecurityPage';
import ChatSupport from '../Chat/ChatSupport';
import ProfileComponent from '../Profile/ProfileComponent';

interface AdminDashboardProps {
  activeTab: string;
  supabase: SupabaseClient;
  user: User;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ activeTab, supabase, user }) => {
  const [stats, setStats] = useState({
    totalTrucks: 0,
    activeDrivers: 0,
    totalRevenue: 0,
    fuelCosts: 0,
    activeTrips: 0,
    completedTrips: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    // Simulate fetching stats
    setStats({
      totalTrucks: 24,
      activeDrivers: 18,
      totalRevenue: 125600,
      fuelCosts: 18400,
      activeTrips: 12,
      completedTrips: 156,
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'routes':
        return <RouteGenerator />;
      case 'fleet':
        return <FleetManagement supabase={supabase} />;
      case 'users':
        return <UserManagement supabase={supabase} />;
      case 'analytics':
        return <Analytics supabase={supabase} />;
      case 'expenses':
        return <ExpenseManagement supabase={supabase} />;
      case 'reports':
        return <ReportsComponent supabase={supabase} />;
      case 'settings':
        return <SettingsComponent supabase={supabase} />;
      case 'security':
        return <SecurityPage />;
      case 'profile':
        return <ProfileComponent user={user} supabase={supabase} />;
      
      
      case 'chat':
        return <ChatSupport />;
      default:
        return renderOverview();
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome back, Admin!</h1>
        <p className="opacity-90">Here's what's happening with your fleet today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Trucks</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{stats.totalTrucks}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
              <Truck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600 dark:text-green-400">+2.5%</span>
            <span className="text-slate-500 dark:text-slate-400 ml-1">from last month</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Drivers</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{stats.activeDrivers}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
              <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600 dark:text-green-400">All online</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Revenue</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">${stats.totalRevenue.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
              <DollarSign className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600 dark:text-green-400">+12.3%</span>
            <span className="text-slate-500 dark:text-slate-400 ml-1">from last month</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Fuel Costs</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">${stats.fuelCosts.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
              <Fuel className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <AlertCircle className="w-4 h-4 text-orange-500 mr-1" />
            <span className="text-orange-600 dark:text-orange-400">-5.2%</span>
            <span className="text-slate-500 dark:text-slate-400 ml-1">from last month</span>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Map */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Fleet Live Tracking</h3>
          <LiveMap height="300px" />
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Recent Trips</h3>
          <div className="space-y-4">
            {[
              { id: 1, driver: 'Ion Popescu', route: 'Chișinău → București', status: 'In Transit', progress: 65 },
              { id: 2, driver: 'Maria Ionescu', route: 'București → Cluj-Napoca', status: 'Loading', progress: 10 },
              { id: 3, driver: 'Andrei Lupu', route: 'Iași → Timișoara', status: 'Delivered', progress: 100 },
            ].map((trip) => (
              <div key={trip.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{trip.driver[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 dark:text-white">{trip.driver}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{trip.route}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    trip.status === 'Delivered' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      : trip.status === 'In Transit'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                      : 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
                  }`}>
                    {trip.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <InteractiveCharts type="revenue" title="Revenue Trends" height={250} />
        <InteractiveCharts type="fuel" title="Fuel Consumption" height={250} />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {renderContent()}
    </div>
  );
};

export default AdminDashboard;
