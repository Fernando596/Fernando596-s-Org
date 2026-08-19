import { getSupabase } from './supabaseClient';
import { ReadingProgress } from '../types';
import { LocalStorageService } from './storage';

export const readingService = {
  async getReadingProgress(userId?: string): Promise<ReadingProgress> {
    const client = getSupabase();
    if (!client || !userId || userId === 'local-demo-user') {
      return LocalStorageService.getProgress();
    }

    try {
      const { data: progressRows, error } = await client
        .from('reading_progress')
        .select('*')
        .eq('user_id', userId)
        .eq('completed', true);

      const { data: historyRows } = await client
        .from('reading_history')
        .select('*')
        .eq('user_id', userId)
        .order('started_at', { ascending: false })
        .limit(20);

      if (error || !progressRows) {
        return LocalStorageService.getProgress();
      }

      const completedChapters = progressRows.map((r: any) => `${r.book}-${r.chapter}`);
      const readHistory = (historyRows || []).map((h: any) => ({
        date: h.started_at.split('T')[0],
        reference: `${h.book}-${h.chapter}`,
        title: `${h.book} ${h.chapter}`,
      }));

      const progress: ReadingProgress = {
        completedChapters,
        currentStreak: Math.max(1, completedChapters.length),
        lastReadDate: historyRows?.[0]?.started_at?.split('T')[0] || new Date().toISOString().split('T')[0],
        dailyGoalMinutes: 15,
        totalMinutesRead: completedChapters.length * 10,
        readHistory: readHistory.length > 0 ? readHistory : LocalStorageService.getProgress().readHistory,
      };

      LocalStorageService.saveProgress(progress);
      return progress;
    } catch {
      return LocalStorageService.getProgress();
    }
  },

  async markChapterCompleted(
    chapterKey: string,
    title: string,
    userId?: string
  ): Promise<ReadingProgress> {
    const localUpdated = LocalStorageService.markChapterCompleted(chapterKey, title);
    const client = getSupabase();

    if (!client || !userId || userId === 'local-demo-user') {
      return localUpdated;
    }

    try {
      const [book, chapterStr] = chapterKey.split('-');
      const chapter = parseInt(chapterStr, 10) || 1;

      // Upsert reading progress
      await client.from('reading_progress').upsert({
        user_id: userId,
        plan_name: 'Anual',
        book,
        chapter,
        completed: true,
        progress_percentage: 100,
        completed_at: new Date().toISOString(),
      }, { onConflict: 'user_id,plan_name,book,chapter' });

      // Add to reading history
      await client.from('reading_history').insert({
        user_id: userId,
        book,
        chapter,
        progress: 100,
        completed_at: new Date().toISOString(),
      });
    } catch (e) {
      console.warn('Erro ao salvar progresso de leitura no Supabase:', e);
    }

    return localUpdated;
  },
};
