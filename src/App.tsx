import React, { useState, useEffect } from 'react';
import LandingPage from './components/Landing/LandingPage';
import AuthComponent from './components/Auth/AuthComponent';
import Dashboard from './components/Dashboard/Dashboard';
import { User } from '@supabase/supabase-js';
import { supabase } from './lib/supabaseClient';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [showDashboard, setShowDashboard] = useState(false);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchUserProfile(session.user.id);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchUserProfile(session.user.id);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserProfile = async (userId: string) => {
    try {
      // Add a small delay to ensure profile is created by trigger
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile:', error);
        return;
      }

      if (!data) {
        // If no profile exists, create one
        const user = await supabase.auth.getUser();
        if (user.data.user) {
          const { data: newProfile, error: createError } = await supabase
            .from('profiles')
            .insert({
              id: userId,
              email: user.data.user.email || '',
              full_name: user.data.user.user_metadata?.full_name || 'User',
              role: user.data.user.user_metadata?.role || 'driver'
            })
            .select()
            .single();

          if (createError) {
            console.error('Error creating profile:', createError);
            return;
          }
          setUserProfile(newProfile);
        }
        return;
      }

      setUserProfile(data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-400"></div>
          <p className="text-white font-medium">Loading RoadPulse...</p>
        </div>
      </div>
    );
  }

  if (!showDashboard && !user) {
    return <LandingPage onGetStarted={() => setShowDashboard(true)} />;
  }

  if (!user) {
    return <AuthComponent onBack={() => setShowDashboard(false)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Dashboard user={user} userProfile={userProfile} supabase={supabase} />
    </div>
  );
}

export default App;