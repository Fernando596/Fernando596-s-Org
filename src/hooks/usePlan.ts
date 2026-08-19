import { useState, useEffect, useCallback } from 'react';
import { Plan, UserSubscription } from '../types';
import { planService } from '../services/planService';

/**
 * usePlan hook (Legado/Compatibilidade)
 * Na plataforma 100% gratuita, todos os usuários têm acesso completo a todos os recursos.
 */
export function usePlan(userId?: string) {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const refreshPlan = useCallback(async () => {
    setLoading(true);
    const allPlans = await planService.getPlans();
    setPlans(allPlans);
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshPlan();
  }, [refreshPlan]);

  const upgrade = useCallback(async () => {
    return true;
  }, []);

  return {
    plans,
    currentPlanSlug: 'FREE' as const,
    isPremium: true, // Todos os usuários possuem acesso liberado a todos os estudos e recursos
    hasFullAccess: true,
    subscription: null,
    loading,
    refreshPlan,
    upgrade,
  };
}
