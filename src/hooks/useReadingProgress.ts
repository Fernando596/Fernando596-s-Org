import { useState, useEffect, useCallback } from 'react';
import { ReadingProgress } from '../types';
import { readingService } from '../services/readingService';
import { LocalStorageService } from '../services/storage';

export function useReadingProgress(userId?: string) {
  const [progress, setProgress] = useState<ReadingProgress>(LocalStorageService.getProgress());
  const [loading, setLoading] = useState<boolean>(true);

  const refreshProgress = useCallback(async () => {
    setLoading(true);
    const data = await readingService.getReadingProgress(userId);
    setProgress(data);
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    refreshProgress();
  }, [refreshProgress]);

  const markChapterCompleted = useCallback(
    async (chapterKey: string, title: string) => {
      const updated = await readingService.markChapterCompleted(chapterKey, title, userId);
      setProgress({ ...updated });
      return updated;
    },
    [userId]
  );

  const updateStreak = useCallback(() => {
    setProgress((prev) => {
      const next = { ...prev, currentStreak: (prev?.currentStreak || 0) + 1 };
      LocalStorageService.saveProgress(next);
      return next;
    });
  }, []);

  return {
    progress,
    loading,
    refreshProgress,
    markChapterCompleted,
    markChapterRead: markChapterCompleted,
    updateStreak,
  };
}
