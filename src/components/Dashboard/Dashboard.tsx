import React, { useState, useEffect } from 'react';
import { User } from '@supabase/supabase-js';
import { SupabaseClient } from '@supabase/supabase-js';
import Sidebar from './Sidebar';
import Header from './Header';
import AdminDashboard from './AdminDashboard';
import DispatcherDashboard from './DispatcherDashboard';
import DriverDashboard from './DriverDashboard';
import ChatSupport from '../Chat/ChatSupport';
import NotificationSystem from '../Notifications/NotificationSystem';
import { supabase } from '../../lib/supabaseClient';

interface DashboardProps {
  user: User;
  userProfile: any;
  supabase: SupabaseClient;
}

const Dashboard: React.FC<DashboardProps> = ({ user, userProfile, supabase }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Apply dark mode
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const renderDashboard = () => {
    const role = userProfile?.role || 'driver';
    
    switch (role) {
      case 'admin':
        return <AdminDashboard activeTab={activeTab} supabase={supabase} user={user} />;
      case 'dispatcher':
        return <DispatcherDashboard activeTab={activeTab} supabase={supabase} user={user} />;
      default:
        return <DriverDashboard activeTab={activeTab} supabase={supabase} user={user} />;
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-900 transition-all duration-300 ${darkMode ? 'dark' : ''}`}>
      <div className="flex">
        <Sidebar
          userProfile={userProfile}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />
        
        <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
          <Header
            user={user}
            userProfile={userProfile}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            setActiveTab={setActiveTab}
            supabase={supabase}
          />
          
          <main className="p-6">
            {renderDashboard()}
          </main>
        </div>
      </div>
      
      <ChatSupport />
      <NotificationSystem notifications={notifications} />
    </div>
  );
};

export default Dashboard;
