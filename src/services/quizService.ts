import { getSupabase } from './supabaseClient';
import { QuizSession } from '../types';

export const quizService = {
  async saveQuizAttempt(
    session: QuizSession,
    userId?: string
  ): Promise<void> {
    const client = getSupabase();
    if (!client || !userId || userId === 'local-demo-user') {
      return;
    }

    try {
      await client.from('quiz_attempts').insert({
        user_id: userId,
        score: session.score,
        correct_answers: Math.round((session.score / 100) * session.totalQuestions),
        total_questions: session.totalQuestions,
        completed_at: new Date().toISOString(),
      });
    } catch (e) {
      console.warn('Erro ao registrar resultado do quiz no Supabase:', e);
    }
  },

  async getLeaderboard(): Promise<{ displayName: string; score: number; date: string }[]> {
    const client = getSupabase();
    if (!client) {
      return [
        { displayName: 'Pr. Lucas Emanuel', score: 980, date: 'Hoje' },
        { displayName: 'Dra. Débora Santos', score: 920, date: 'Hoje' },
        { displayName: 'Tiago Alencar', score: 850, date: 'Ontem' },
      ];
    }

    try {
      const { data, error } = await client
        .from('quiz_attempts')
        .select('score, completed_at, profiles(display_name)')
        .order('score', { ascending: false })
        .limit(10);

      if (error || !data) {
        return [];
      }

      return data.map((d: any) => ({
        displayName: d.profiles?.display_name || 'Estudante Anônimo',
        score: d.score,
        date: new Date(d.completed_at).toLocaleDateString('pt-BR'),
      }));
    } catch {
      return [];
    }
  },
};
