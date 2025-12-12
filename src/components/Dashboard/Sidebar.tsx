import React from 'react';
import { 
  Home, 
  Truck, 
  MapPin, 
  Users, 
  DollarSign, 
  BarChart3, 
  Settings, 
  Route,
  Fuel,
  FileText,
  Shield,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  userProfile: any;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  userProfile, 
  activeTab, 
  setActiveTab, 
  collapsed, 
  setCollapsed 
}) => {
  const role = userProfile?.role || 'driver';

  const getMenuItems = () => {
    const commonItems = [
      { id: 'overview', label: 'Overview', icon: Home },
      { id: 'routes', label: 'Route Generator', icon: Route },
    ];

    switch (role) {
      case 'admin':
        return [
          ...commonItems,
          { id: 'fleet', label: 'Fleet Management', icon: Truck },
          { id: 'users', label: 'User Management', icon: Users },
          { id: 'analytics', label: 'Analytics', icon: BarChart3 },
          { id: 'expenses', label: 'Expenses', icon: DollarSign },
          { id: 'fuel', label: 'Fuel Management', icon: Fuel },
          { id: 'reports', label: 'Reports', icon: FileText },
          { id: 'security', label: 'Security', icon: Shield },
          { id: 'settings', label: 'Settings', icon: Settings },
        ];
      case 'dispatcher':
        return [
          ...commonItems,
          { id: 'dispatch', label: 'Dispatch', icon: MapPin },
          { id: 'drivers', label: 'Drivers', icon: Users },
          { id: 'tracking', label: 'Live Tracking', icon: Truck },
          { id: 'expenses', label: 'Expenses', icon: DollarSign },
          { id: 'reports', label: 'Reports', icon: FileText },
          { id: 'settings', label: 'Settings', icon: Settings },
        ];
      default:
        return [
          ...commonItems,
          { id: 'trips', label: 'My Trips', icon: MapPin },
          { id: 'expenses', label: 'Expenses', icon: DollarSign },
          { id: 'fuel', label: 'Fuel Logs', icon: Fuel },
          { id: 'profile', label: 'Profile', icon: Settings },
        ];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className={`fixed left-0 top-0 h-full bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transition-all duration-300 z-30 ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            {!collapsed && (
              <div>
                <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                  RoadPulse<span className="text-blue-600">.md</span>
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 capitalize">
                  {role} Dashboard
                </p>
              </div>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              {collapsed ? (
                <ChevronRight className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              ) : (
                <ChevronLeft className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600 dark:text-blue-400' : ''}`} />
                {!collapsed && (
                  <span className="font-medium truncate">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Info */}
        {!collapsed && (
          <div className="p-4 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {userProfile?.full_name?.[0]?.toUpperCase() || 'U'}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
                  {userProfile?.full_name || 'User'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                  {role}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
