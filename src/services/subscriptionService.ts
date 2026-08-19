import { getSupabase } from './supabaseClient';
import { UserSubscription } from '../types';
import { LocalStorageService } from './storage';
import { planService } from './planService';

export const subscriptionService = {
  /**
   * Get active subscription of user
   */
  async getUserSubscription(userId?: string): Promise<UserSubscription | null> {
    const client = getSupabase();
    if (!client || !userId || userId === 'local-demo-user') {
      const localProfile = LocalStorageService.getProfile();
      return {
        id: 'local-sub',
        userId: 'local-demo-user',
        planId: localProfile.plan === 'PREMIUM' ? 'a0000000-0000-0000-0000-000000000002' : 'a0000000-0000-0000-0000-000000000001',
        planSlug: localProfile.plan || 'FREE',
        status: 'active',
        provider: 'local',
        currentPeriodStart: new Date().toISOString(),
        currentPeriodEnd: new Date(Date.now() + 30 * 86400000).toISOString(),
        cancelAtPeriodEnd: false,
      };
    }

    try {
      const { data, error } = await client
        .from('subscriptions')
        .select('*, plans(*)')
        .eq('user_id', userId)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error || !data) {
        return null;
      }

      return {
        id: data.id,
        userId: data.user_id,
        planId: data.plan_id,
        planSlug: data.plans?.slug === 'PREMIUM' ? 'PREMIUM' : 'FREE',
        status: data.status,
        provider: data.provider,
        currentPeriodStart: data.current_period_start,
        currentPeriodEnd: data.current_period_end,
        cancelAtPeriodEnd: data.cancel_at_period_end,
      };
    } catch {
      return null;
    }
  },

  /**
   * Safe centralized method to retrieve current plan
   */
  async getUserPlan(userId?: string): Promise<'FREE' | 'PREMIUM'> {
    const sub = await subscriptionService.getUserSubscription(userId);
    return sub?.planSlug || 'FREE';
  },

  /**
   * Simulate upgrading plan (ready for Stripe Webhook)
   */
  async upgradePlan(userId: string, targetSlug: 'PREMIUM'): Promise<boolean> {
    const client = getSupabase();
    const plans = await planService.getPlans();
    const targetPlan = plans.find((p) => p.slug === targetSlug);

    // Update local state cache
    const current = LocalStorageService.getProfile();
    LocalStorageService.saveProfile({ ...current, plan: targetSlug });

    if (!client || !userId || userId === 'local-demo-user' || !targetPlan) {
      return true;
    }

    try {
      // Upsert subscription
      await client.from('subscriptions').insert({
        user_id: userId,
        plan_id: targetPlan.id,
        status: 'active',
        provider: 'manual_upgrade',
        current_period_start: new Date().toISOString(),
        current_period_end: new Date(Date.now() + 30 * 86400000).toISOString(),
      });
      return true;
    } catch (e) {
      console.warn('Erro ao atualizar assinatura no Supabase:', e);
      return true;
    }
  },
};
