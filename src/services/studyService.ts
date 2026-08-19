import { getSupabase } from './supabaseClient';
import { GeneratedStudy } from '../types';
import { LocalStorageService } from './storage';

export const studyService = {
  async getSavedStudies(userId?: string): Promise<GeneratedStudy[]> {
    const client = getSupabase();
    if (!client || !userId || userId === 'local-demo-user') {
      return LocalStorageService.getStudies();
    }

    try {
      const { data, error } = await client
        .from('studies')
        .select('*')
        .eq('user_id', userId)
        .eq('is_saved', true)
        .order('created_at', { ascending: false });

      if (error || !data) {
        return LocalStorageService.getStudies();
      }

      const studies: GeneratedStudy[] = data.map((d: any) => ({
        id: d.id,
        title: d.title,
        theme: d.topic || d.title,
        book: d.book,
        chapter: d.chapter,
        level: d.level,
        format: d.study_type,
        depth: 'aprofundado',
        objective: d.content?.objective || '',
        audience: 'Geral',
        createdAt: d.created_at,
        content: d.content,
      }));

      LocalStorageService.saveStudies(studies);
      return studies;
    } catch {
      return LocalStorageService.getStudies();
    }
  },

  async saveStudy(study: GeneratedStudy, userId?: string): Promise<GeneratedStudy> {
    LocalStorageService.addStudy(study);
    const client = getSupabase();

    if (!client || !userId || userId === 'local-demo-user') {
      return study;
    }

    try {
      const { data, error } = await client
        .from('studies')
        .insert({
          user_id: userId,
          title: study.title,
          topic: study.theme,
          book: study.book,
          chapter: study.chapter,
          level: study.level,
          study_type: study.format,
          content: study.content,
          is_saved: true,
        })
        .select()
        .single();

      if (!error && data) {
        return {
          ...study,
          id: data.id,
        };
      }
    } catch (e) {
      console.warn('Erro ao salvar estudo no Supabase:', e);
    }

    return study;
  },

  async deleteStudy(studyId: string, userId?: string): Promise<void> {
    const current = LocalStorageService.getStudies();
    LocalStorageService.saveStudies(current.filter((s) => s.id !== studyId));
    const client = getSupabase();

    if (!client || !userId || userId === 'local-demo-user') {
      return;
    }

    try {
      await client.from('studies').delete().eq('id', studyId).eq('user_id', userId);
    } catch (e) {
      console.warn('Erro ao remover estudo no Supabase:', e);
    }
  },
};
