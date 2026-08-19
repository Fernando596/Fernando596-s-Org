import { getSupabase } from './supabaseClient';
import { UserProfile, StudyLevel } from '../types';
import { LocalStorageService, DEFAULT_PROFILE } from './storage';

export const profileService = {
  async getProfile(userId?: string): Promise<UserProfile> {
    const client = getSupabase();
    if (!client || !userId || userId === 'local-demo-user') {
      return LocalStorageService.getProfile();
    }

    try {
      const { data, error } = await client
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error || !data) {
        return LocalStorageService.getProfile();
      }

      // Also get subscription to determine plan
      const { data: subData } = await client
        .from('subscriptions')
        .select('*, plans(*)')
        .eq('user_id', userId)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      const planSlug: 'FREE' | 'PREMIUM' = subData?.plans?.slug === 'PREMIUM' ? 'PREMIUM' : 'FREE';

      const profile: UserProfile = {
        name: data.display_name || DEFAULT_PROFILE.name,
        email: data.email || DEFAULT_PROFILE.email,
        avatar: data.avatar_url || DEFAULT_PROFILE.avatar,
        studyLevel: (data.study_level as StudyLevel) || 'intermediario',
        preferredTheme: data.theme || 'dark',
        fontSize: data.font_size || 'normal',
        studyGoal: data.bio || DEFAULT_PROFILE.studyGoal,
        plan: planSlug,
        dailyVerseNotification: true,
      };

      // Sync local storage cache
      LocalStorageService.saveProfile(profile);
      return profile;
    } catch {
      return LocalStorageService.getProfile();
    }
  },

  async updateProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile> {
    const client = getSupabase();
    const current = LocalStorageService.getProfile();
    const updatedProfile = { ...current, ...updates };
    LocalStorageService.saveProfile(updatedProfile);

    if (!client || !userId || userId === 'local-demo-user') {
      return updatedProfile;
    }

    try {
      await client
        .from('profiles')
        .update({
          display_name: updates.name,
          avatar_url: updates.avatar,
          bio: updates.studyGoal,
          study_level: updates.studyLevel,
          theme: updates.preferredTheme,
          font_size: updates.fontSize,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId);
    } catch (e) {
      console.warn('Erro ao atualizar perfil no Supabase:', e);
    }

    return updatedProfile;
  },
};
