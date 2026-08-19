import { useState, useEffect, useCallback } from 'react';
import { PlanLimits } from '../types';
import { usageService } from '../services/usageService';

export function useUsage(userId?: string) {
  const [limits, setLimits] = useState<PlanLimits | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshUsage = useCallback(async () => {
    setLoading(true);
    const data = await usageService.getPlanLimits(userId);
    setLimits(data);
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    refreshUsage();
  }, [refreshUsage]);

  const canUse = useCallback(
    async (feature: 'chat' | 'study' | 'quiz') => {
      return usageService.canUseFeature(feature, userId);
    },
    [userId]
  );

  const consume = useCallback(
    async (
      feature: 'chat' | 'study' | 'quiz' | 'summary' | 'deep_analysis',
      model?: string,
      inTokens?: number,
      outTokens?: number
    ) => {
      const res = await usageService.consumeUsage(feature, userId, model, inTokens, outTokens);
      await refreshUsage();
      return res;
    },
    [userId, refreshUsage]
  );

  return {
    limits,
    loading,
    refreshUsage,
    canUse,
    consume,
  };
}
