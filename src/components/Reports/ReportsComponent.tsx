import React, { useState } from 'react';
import { SupabaseClient } from '@supabase/supabase-js';
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter,
  TrendingUp,
  DollarSign,
  Truck,
  Users,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import InteractiveCharts from '../Charts/InteractiveCharts';
import { supabase } from '../../lib/supabaseClient';

interface ReportsComponentProps {
  supabase: SupabaseClient;
}

const ReportsComponent: React.FC<ReportsComponentProps> = ({ supabase }) => {
  const [selectedReport, setSelectedReport] = useState('financial');
  const [dateRange, setDateRange] = useState('month');
  const [isGenerating, setIsGenerating] = useState(false);

  const exportToPDF = (reportType: string) => {
    // Create PDF content
    const content = `
      RoadPulse Report - ${reportType.charAt(0).toUpperCase() + reportType.slice(1)}
      Generated: ${new Date().toLocaleDateString()}
      
      ${reportType === 'financial' ? 'Total Revenue: $2.4M\nProfit Margin: 15.3%' : 
        reportType === 'fleet' ? 'Fleet Efficiency: 87.5%\nActive Trucks: 24' :
        reportType === 'driver' ? 'Driver Performance: 92.8%\nOn-time Delivery: 94.2%' :
        'Operations Summary\nCompleted Trips: 1,247\nAverage Delivery Time: 28.5h'}
    `;
    
    // Create and download file
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportType}-report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const reportTypes = [
    { id: 'financial', name: 'Financial Report', icon: DollarSign, color: 'bg-green-500' },
    { id: 'fleet', name: 'Fleet Performance', icon: Truck, color: 'bg-blue-500' },
    { id: 'driver', name: 'Driver Analytics', icon: Users, color: 'bg-purple-500' },
    { id: 'operational', name: 'Operations Summary', icon: Activity, color: 'bg-orange-500' },
  ];

  const generateReport = async () => {
    setIsGenerating(true);
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsGenerating(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Advanced Reports</h1>
            <p className="text-blue-200">Generate comprehensive insights and analytics</p>
          </div>
          <div className="p-4 bg-white/10 backdrop-blur-xl rounded-xl">
            <FileText className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Report Type Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportTypes.map((report) => {
          const Icon = report.icon;
          return (
            <div
              key={report.id}
              onClick={() => setSelectedReport(report.id)}
              className={`p-6 rounded-xl cursor-pointer transition-all duration-300 border-2 ${
                selectedReport === report.id
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg scale-105'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 ${report.color} rounded-xl`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-white">{report.name}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Detailed analysis</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-slate-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="week">Last 7 Days</option>
                <option value="month">Last 30 Days</option>
                <option value="quarter">Last Quarter</option>
                <option value="year">Last Year</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-slate-400" />
              <select className="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>All Regions</option>
                <option>North America</option>
                <option>Europe</option>
                <option>Asia</option>
              </select>
            </div>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={generateReport}
              disabled={isGenerating}
              className="flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium transition-colors"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <BarChart3 className="w-4 h-4" />
                  <span>Generate Report</span>
                </>
              )}
            </button>
            <button 
              onClick={() => exportToPDF(selectedReport)}
              className="flex items-center space-x-2 px-6 py-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Report Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <InteractiveCharts type="revenue" title="Revenue Analysis" height={300} />
        <InteractiveCharts type="fuel" title="Fuel Consumption" height={300} />
        <InteractiveCharts type="trips" title="Trip Volume" height={300} />
        <InteractiveCharts type="expenses" title="Operating Expenses" height={300} />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Total Revenue</p>
              <p className="text-3xl font-bold">$2.4M</p>
              <p className="text-green-200 text-sm mt-2">+15.3% vs last period</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Fleet Efficiency</p>
              <p className="text-3xl font-bold">87.5%</p>
              <p className="text-blue-200 text-sm mt-2">+2.1% vs last period</p>
            </div>
            <Truck className="w-8 h-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Driver Performance</p>
              <p className="text-3xl font-bold">92.8%</p>
              <p className="text-purple-200 text-sm mt-2">+5.7% vs last period</p>
            </div>
            <Users className="w-8 h-8 text-purple-200" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsComponent;