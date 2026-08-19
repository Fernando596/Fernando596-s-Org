import { getSupabase } from './supabaseClient';
import { Plan } from '../types';

export const DEFAULT_PLANS: Plan[] = [
  {
    id: 'a0000000-0000-0000-0000-000000000001',
    name: 'Gratuito',
    slug: 'FREE',
    description: 'Acesso essencial à Bíblia Sagrada, anotações, favoritos e assistente teológico.',
    priceMonthly: 0,
    priceYearly: 0,
    currency: 'BRL',
    aiQuestionsLimit: 20,
    studyGenerationLimit: 5,
    quizGenerationLimit: 10,
    features: [
      'Leitor Bíblico Completo e Concordância',
      'Dicionário Strong e Línguas Originais',
      'Até 20 perguntas mensais com IA teológica',
      'Até 5 estudos gerados por mês',
      'Anotações e Favoritos sincronizados',
      'Quizzes e Desafios Bíblicos',
    ],
    isActive: true,
  },
  {
    id: 'a0000000-0000-0000-0000-000000000002',
    name: 'Teólogo Premium',
    slug: 'PREMIUM',
    description: 'Acesso sem limites com IA teológica avançada, exegese profunda e mapas 3D.',
    priceMonthly: 29.9,
    priceYearly: 299.0,
    currency: 'BRL',
    aiQuestionsLimit: 500,
    studyGenerationLimit: 100,
    quizGenerationLimit: 200,
    features: [
      'Tudo incluído no plano Gratuito',
      '500 perguntas mensais com IA teológica de ponta',
      'Estudos Exegéticos, Sermões e Esboços Ilimitados',
      'Atlas Cartográfico e Reconstituições 3D',
      'Análise de Manuscritos e Variantes Textuais',
      'Exportação em PDF e Markdown com notas',
      'Acesso Prioritário a Novos Recursos',
    ],
    isActive: true,
  },
];

export const planService = {
  async getPlans(): Promise<Plan[]> {
    const client = getSupabase();
    if (!client) {
      return DEFAULT_PLANS;
    }

    try {
      const { data, error } = await client
        .from('plans')
        .select('*')
        .eq('is_active', true)
        .order('price_monthly', { ascending: true });

      if (error || !data || data.length === 0) {
        return DEFAULT_PLANS;
      }

      return data.map((item: any) => ({
        id: item.id,
        name: item.name,
        slug: item.slug as 'FREE' | 'PREMIUM',
        description: item.description || '',
        priceMonthly: Number(item.price_monthly),
        priceYearly: Number(item.price_yearly),
        currency: item.currency || 'BRL',
        aiQuestionsLimit: item.ai_questions_limit || 20,
        studyGenerationLimit: item.study_generation_limit || 5,
        quizGenerationLimit: item.quiz_generation_limit || 10,
        features: Array.isArray(item.features) ? item.features : [],
        isActive: item.is_active,
      }));
    } catch {
      return DEFAULT_PLANS;
    }
  },

  async getPlanBySlug(slug: 'FREE' | 'PREMIUM'): Promise<Plan> {
    const plans = await planService.getPlans();
    return plans.find((p) => p.slug === slug) || DEFAULT_PLANS[0];
  },
};
