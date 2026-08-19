import { getSupabase } from './supabaseClient';

export type EventName =
  | 'user_signup'
  | 'login'
  | 'bible_read'
  | 'search'
  | 'ai_question'
  | 'study_generated'
  | 'quiz_started'
  | 'quiz_completed'
  | 'favorite_created'
  | 'note_created'
  | 'subscription_started'
  | 'subscription_canceled';

export const analyticsService = {
  async trackEvent(eventName: EventName, metadata: Record<string, any> = {}, userId?: string): Promise<void> {
    const client = getSupabase();
    if (!client) {
      return;
    }

    try {
      await client.from('user_events').insert({
        user_id: userId || null,
        event_name: eventName,
        metadata,
      });
    } catch {
      // Non-blocking analytics
    }
  },
};
