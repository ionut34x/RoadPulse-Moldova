import React from 'react';
import { SupabaseClient } from '@supabase/supabase-js';
import { BarChart3, TrendingUp, DollarSign, Fuel, Clock, MapPin } from 'lucide-react';
import InteractiveCharts from '../Charts/InteractiveCharts';
import LiveMap from '../Maps/LiveMap';
import { supabase } from '../../lib/supabaseClient';

interface AnalyticsProps {
  supabase: SupabaseClient;
}

const Analytics: React.FC<AnalyticsProps> = ({ supabase }) => {
  const mockData = {
    revenue: [
      { month: 'Jan', amount: 45000 },
      { month: 'Feb', amount: 52000 },
      { month: 'Mar', amount: 48000 },
      { month: 'Apr', amount: 61000 },
      { month: 'May', amount: 55000 },
      { month: 'Jun', amount: 67000 },
    ],
    fuelConsumption: [
      { month: 'Jan', gallons: 8500 },
      { month: 'Feb', gallons: 9200 },
      { month: 'Mar', gallons: 8800 },
      { month: 'Apr', gallons: 10100 },
      { month: 'May', gallons: 9500 },
      { month: 'Jun', gallons: 11000 },
    ]
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Analytics Dashboard</h2>
        <p className="text-slate-600 dark:text-slate-400">Comprehensive insights into your fleet operations</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Revenue</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">$328,000</p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1">+12.5% from last period</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
              <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Fuel Costs</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">$57,100</p>
              <p className="text-sm text-red-600 dark:text-red-400 mt-1">+8.2% from last period</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
              <Fuel className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Miles</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">245,680</p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1">+15.3% from last period</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
              <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Delivery Time</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">28.5h</p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1">-5.2% from last period</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
              <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <InteractiveCharts type="revenue" title="Monthly Revenue" height={300} />
        <InteractiveCharts type="fuel" title="Fuel Consumption" height={300} />
      </div>

      {/* Fleet Map */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Fleet Distribution</h3>
        <LiveMap height="400px" />
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <InteractiveCharts type="trips" title="Trip Volume" height={300} />
        <InteractiveCharts type="expenses" title="Operating Expenses" height={300} />
      </div>

      {/* Performance Metrics */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Fleet Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <div className="w-16 h-16 mx-auto bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-3">
              <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h4 className="font-semibold text-slate-800 dark:text-white">On-Time Delivery</h4>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">94.2%</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">+2.1% this month</p>
          </div>

          <div className="text-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <div className="w-16 h-16 mx-auto bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-3">
              <BarChart3 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="font-semibold text-slate-800 dark:text-white">Fuel Efficiency</h4>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">6.8 MPG</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">+0.3 this month</p>
          </div>

          <div className="text-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <div className="w-16 h-16 mx-auto bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mb-3">
              <Clock className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h4 className="font-semibold text-slate-800 dark:text-white">Driver Utilization</h4>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400 mt-2">87.5%</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">+1.8% this month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;