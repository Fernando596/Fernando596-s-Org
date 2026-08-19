import { useState, useEffect, useCallback } from 'react';
import { SupabaseAuthUser, StudyLevel, UserProfile } from '../types';
import { authService } from '../services/authService';
import { profileService } from '../services/profileService';
import { LocalStorageService } from '../services/storage';
import { getSupabase } from '../services/supabaseClient';

export function useAuth() {
  const [user, setUser] = useState<SupabaseAuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function checkUser() {
      try {
        const currentUser = await authService.getCurrentUser();
        if (isMounted) {
          setUser(currentUser);
          setLoading(false);
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    checkUser();

    const client = getSupabase();
    if (client) {
      const { data: { subscription } } = client.auth.onAuthStateChange(async (_event, session) => {
        if (session?.user) {
          const u = await authService.getCurrentUser();
          if (isMounted) setUser(u);
        } else {
          if (isMounted) setUser(null);
        }
      });

      return () => {
        isMounted = false;
        subscription.unsubscribe();
      };
    }

    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback(async (email: string, pass: string) => {
    setLoading(true);
    setError(null);
    const res = await authService.signIn(email, pass);
    if (res.error) {
      setError(res.error);
      setLoading(false);
      return false;
    }
    setUser(res.user);
    setLoading(false);
    return true;
  }, []);

  const register = useCallback(
    async (email: string, pass: string, name: string, level: StudyLevel = 'intermediario') => {
      setLoading(true);
      setError(null);
      const res = await authService.signUp(email, pass, name, level);
      if (res.error) {
        setError(res.error);
        setLoading(false);
        return { success: false, error: res.error, requiresEmailConfirmation: false };
      }
      if (res.requiresEmailConfirmation) {
        setLoading(false);
        return { success: true, error: null, requiresEmailConfirmation: true };
      }
      setUser(res.user);
      setLoading(false);
      return { success: true, error: null, requiresEmailConfirmation: false };
    },
    []
  );

  const logout = useCallback(async () => {
    await authService.signOut();
    setUser(null);
  }, []);

  const [profile, setProfile] = useState<UserProfile>(() => LocalStorageService.getProfile());

  useEffect(() => {
    if (user) {
      setProfile((prev) => ({
        ...prev,
        id: user.id,
        name: user.displayName || prev.name,
        email: user.email || prev.email,
        studyLevel: user.studyLevel || prev.studyLevel,
        preferredTheme: user.preferredTheme === 'dark' ? 'dark' : 'light',
        fontSize: user.fontSize || prev.fontSize,
      }));
    }
  }, [user]);

  const updateProfile = useCallback(async (updated: Partial<UserProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...updated };
      LocalStorageService.saveProfile(next);
      return next;
    });
    if (user) {
      await profileService.updateProfile(user.id, updated);
    }
  }, [user]);

  return {
    user,
    profile,
    updateProfile,
    loading,
    error,
    login,
    signIn: login,
    register,
    signUp: register,
    logout,
    signOut: logout,
    isAuthenticated: !!user,
  };
}
