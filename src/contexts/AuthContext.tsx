import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { User } from '@supabase/supabase-js';

interface UserProfile {
  id: string;
  user_id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  avatar_url: string | null;
  current_weight: number | null;
  goal_weight: number | null;
  height_cm: number | null;
  age: number | null;
  gender: string | null;
  activity_level: string | null;
  physique_goal: string | null;
  workout_frequency: number | null;
  fast_start_time: string | null;
  fast_end_time: string | null;
  eating_window_hours: number | null;
  daily_calorie_target: number | null;
  daily_protein_target: number | null;
  daily_step_goal: number | null;
  subscription_status: string | null;
  subscription_plan: string | null;
  subscription_started_at: string | null;
  subscription_expires_at: string | null;
  onboarding_completed: boolean;
  created_at: string | null;
  updated_at: string | null;
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<any>;
  signUp: (email: string, password: string) => Promise<any>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadUserProfile = async (userId: string) => {
    try {
      console.log('📋 AuthContext: Loading profile for user:', userId);
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', userId)
        .single();
      
      if (error) {
        console.error('❌ AuthContext: Profile query error:', error);
        console.log('🔍 AuthContext: Setting userProfile to null due to error');
        setUserProfile(null);
        return null;
      }
      
      console.log('✅ AuthContext: Profile loaded successfully:', profile);
      setUserProfile(profile);
      return profile;
    } catch (error) {
      console.error('💥 AuthContext: Error loading user profile:', error);
      console.log('🔍 AuthContext: Setting userProfile to null due to exception');
      setUserProfile(null);
      return null;
    }
  };

  const refreshProfile = async () => {
    if (user) {
      await loadUserProfile(user.id);
    }
  };

  useEffect(() => {
    async function loadUser() {
      setLoading(true);
      try {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
        
        if (user) {
          await loadUserProfile(user.id);
        }
      } finally {
        setLoading(false);
      }
    }
    loadUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setLoading(true);
        console.log('🔄 AuthContext: Auth state changed:', event, session?.user?.email || 'no user');
        const currentUser = session?.user || null;
        setUser(currentUser);
        
        if (currentUser) {
          console.log('👤 AuthContext: User found, loading profile...');
          await loadUserProfile(currentUser.id);
        } else {
          console.log('👻 AuthContext: No user, clearing profile');
          setUserProfile(null);
        }
        console.log('✅ AuthContext: Auth state change handling complete');
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  async function signIn(email: string, password: string) {
    console.log('🔐 AuthContext: Attempting sign in for:', email);
    
    try {
      console.log('🌐 AuthContext: Calling supabase.auth.signInWithPassword...');
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) {
        console.error('❌ AuthContext: Sign in error:', error);
        throw error;
      }
      
      console.log('✅ AuthContext: Sign in successful for:', data.user?.email);
      console.log('👤 AuthContext: User data:', data.user);
      console.log('🎫 AuthContext: Session data:', data.session);
      
      return data;
    } catch (err) {
      console.error('💥 AuthContext: Unexpected error during sign in:', err);
      throw err;
    }
  }

  async function signUp(email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.protocol}//${window.location.host}/onboarding`
      }
    });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUserProfile(null);
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      userProfile, 
      loading, 
      signIn, 
      signUp, 
      signOut, 
      refreshProfile 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
