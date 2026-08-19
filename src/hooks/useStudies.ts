import { useState, useEffect, useCallback } from 'react';
import { GeneratedStudy } from '../types';
import { studyService } from '../services/studyService';
import { LocalStorageService } from '../services/storage';

export function useStudies(userId?: string) {
  const [studies, setStudies] = useState<GeneratedStudy[]>(LocalStorageService.getStudies());
  const [loading, setLoading] = useState<boolean>(true);

  const refreshStudies = useCallback(async () => {
    setLoading(true);
    const data = await studyService.getSavedStudies(userId);
    setStudies(data);
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    refreshStudies();
  }, [refreshStudies]);

  const saveStudy = useCallback(
    async (study: GeneratedStudy) => {
      const saved = await studyService.saveStudy(study, userId);
      setStudies((prev) => [saved, ...prev.filter((s) => s.id !== saved.id)]);
      return saved;
    },
    [userId]
  );

  const deleteStudy = useCallback(
    async (id: string) => {
      await studyService.deleteStudy(id, userId);
      setStudies((prev) => prev.filter((s) => s.id !== id));
    },
    [userId]
  );

  return {
    studies,
    loading,
    refreshStudies,
    saveStudy,
    deleteStudy,
  };
}
