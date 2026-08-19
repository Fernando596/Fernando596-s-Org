import { getSupabase } from './supabaseClient';
import { SupabaseAuthUser, StudyLevel } from '../types';
import { LocalStorageService } from './storage';

export interface AuthResponse {
  user: SupabaseAuthUser | null;
  error: string | null;
  requiresEmailConfirmation?: boolean;
}

export const authService = {
  /**
   * Register a new user with Email + Password and custom metadata
   */
  async signUp(
    email: string,
    password: string,
    displayName: string,
    studyLevel: StudyLevel = 'intermediario'
  ): Promise<AuthResponse> {
    const client = getSupabase();
    if (!client) {
      // Local fallback for offline/development demo mode
      const dummyUser: SupabaseAuthUser = {
        id: 'local-demo-user',
        email,
        displayName: displayName || email.split('@')[0],
        role: 'user',
        studyLevel,
        preferredTheme: 'dark',
        fontSize: 'normal',
        onboardingCompleted: true,
      };
      LocalStorageService.saveProfile({
        name: dummyUser.displayName,
        email: dummyUser.email,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        studyLevel,
        preferredTheme: 'dark',
        fontSize: 'normal',
        studyGoal: 'Estudo teológico bíblico sistemático e devocional.',
        plan: 'FREE',
        dailyVerseNotification: true,
      });
      return { user: dummyUser, error: null };
    }

    try {
      const { data, error } = await client.auth.signUp({
        email,
        password,
        options: {
          data: {
            display_name: displayName,
            study_level: studyLevel,
          },
        },
      });

      if (error) {
        return { user: null, error: error.message };
      }

      if (data.user && !data.session) {
        return {
          user: null,
          error: null,
          requiresEmailConfirmation: true,
        };
      }

      if (data.user) {
        const authUser: SupabaseAuthUser = {
          id: data.user.id,
          email: data.user.email || '',
          displayName: displayName || data.user.email?.split('@')[0] || 'Usuário',
          role: 'user',
          studyLevel,
          preferredTheme: 'dark',
          fontSize: 'normal',
          onboardingCompleted: false,
        };
        return { user: authUser, error: null };
      }

      return { user: null, error: 'Falha no cadastro.' };
    } catch (err: any) {
      return { user: null, error: err.message || 'Erro inesperado no cadastro' };
    }
  },

  /**
   * Log in with Email + Password
   */
  async signIn(email: string, password: string): Promise<AuthResponse> {
    const client = getSupabase();
    if (!client) {
      const localProfile = LocalStorageService.getProfile();
      const user: SupabaseAuthUser = {
        id: 'local-demo-user',
        email: email || localProfile.email,
        displayName: localProfile.name || email.split('@')[0],
        role: 'user',
        studyLevel: localProfile.studyLevel || 'intermediario',
        preferredTheme: localProfile.preferredTheme || 'dark',
        fontSize: localProfile.fontSize || 'normal',
        onboardingCompleted: true,
      };
      return { user, error: null };
    }

    try {
      const { data, error } = await client.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { user: null, error: error.message };
      }

      if (data.user) {
        // Fetch detailed profile from public.profiles
        const { data: profileData } = await client
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();

        const authUser: SupabaseAuthUser = {
          id: data.user.id,
          email: data.user.email || '',
          displayName:
            profileData?.display_name ||
            data.user.user_metadata?.display_name ||
            data.user.email?.split('@')[0] ||
            'Usuário',
          avatarUrl: profileData?.avatar_url,
          role: profileData?.role || 'user',
          studyLevel: profileData?.study_level || 'intermediario',
          preferredTheme: profileData?.theme || 'dark',
          fontSize: profileData?.font_size || 'normal',
          onboardingCompleted: profileData?.onboarding_completed ?? true,
        };

        return { user: authUser, error: null };
      }

      return { user: null, error: 'Credenciais inválidas' };
    } catch (err: any) {
      return { user: null, error: err.message || 'Erro no login' };
    }
  },

  /**
   * Log out session
   */
  async signOut(): Promise<{ error: string | null }> {
    const client = getSupabase();
    if (!client) {
      return { error: null };
    }
    try {
      const { error } = await client.auth.signOut();
      return { error: error ? error.message : null };
    } catch (err: any) {
      return { error: err.message };
    }
  },

  /**
   * Password Recovery Email
   */
  async resetPassword(email: string): Promise<{ success: boolean; error: string | null }> {
    const client = getSupabase();
    if (!client) {
      return { success: true, error: null };
    }
    try {
      const { error } = await client.auth.resetPasswordForEmail(email);
      if (error) return { success: false, error: error.message };
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  },

  /**
   * Get current authenticated user session
   */
  async getCurrentUser(): Promise<SupabaseAuthUser | null> {
    const client = getSupabase();
    if (!client) {
      const p = LocalStorageService.getProfile();
      return {
        id: 'local-demo-user',
        email: p.email,
        displayName: p.name,
        avatarUrl: p.avatar,
        role: 'user',
        studyLevel: p.studyLevel || 'intermediario',
        preferredTheme: p.preferredTheme || 'dark',
        fontSize: p.fontSize || 'normal',
        onboardingCompleted: true,
      };
    }

    try {
      const { data: { session } } = await client.auth.getSession();
      if (!session?.user) return null;

      const { data: profile } = await client
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      return {
        id: session.user.id,
        email: session.user.email || '',
        displayName:
          profile?.display_name ||
          session.user.user_metadata?.display_name ||
          session.user.email?.split('@')[0] ||
          'Usuário',
        avatarUrl: profile?.avatar_url,
        role: profile?.role || 'user',
        studyLevel: profile?.study_level || 'intermediario',
        preferredTheme: profile?.theme || 'dark',
        fontSize: profile?.font_size || 'normal',
        onboardingCompleted: profile?.onboarding_completed ?? true,
      };
    } catch {
      return null;
    }
  },

  /**
   * Complete account deletion (privacy compliance)
   */
  async deleteAccount(userId: string): Promise<{ success: boolean; error: string | null }> {
    const client = getSupabase();
    if (!client) {
      localStorage.clear();
      return { success: true, error: null };
    }
    try {
      const { error } = await client.rpc('delete_user_account', { p_user_id: userId });
      if (error) return { success: false, error: error.message };
      await client.auth.signOut();
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  },
};
