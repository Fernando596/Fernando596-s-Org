import { UserRole } from '../types/content';
import { PlanLimits } from '../types';

export type SystemAccessLevel = 'PUBLIC' | 'USER' | 'EDITOR' | 'REVIEWER' | 'ADMIN' | 'SUPER_ADMIN';

export interface UserAccessContext {
  id?: string;
  email?: string;
  role?: UserRole | string;
  isAuthenticated: boolean;
}

/**
 * AccessControlService
 * Modelo de Acesso: FREE_FOR_ALL (Plataforma 100% Gratuita)
 * Define permissões baseadas em autenticação e papéis editoriais/administrativos,
 * sem qualquer bloqueio comercial ou verificação de plano/assinatura paga.
 */
export class AccessControlService {
  /**
   * Leitura de conteúdos públicos (Bíblia, artigos publicados, enciclopédia, mapas, cronologia)
   */
  static canReadPublicContent(): boolean {
    return true;
  }

  /**
   * Leitura de conteúdos que requerem conta de usuário
   */
  static canReadAuthenticatedContent(context?: UserAccessContext): boolean {
    return Boolean(context?.isAuthenticated);
  }

  /**
   * Uso da Inteligência Artificial Bíblica com controle de cotas técnicas
   */
  static canUseAI(limits?: PlanLimits): { allowed: boolean; reason?: string } {
    if (!limits) {
      return { allowed: true };
    }

    if (limits.remaining.aiQuestions <= 0) {
      return {
        allowed: false,
        reason: 'Você atingiu temporariamente o limite técnico de perguntas diárias. Este limite é renovado automaticamente à meia-noite.'
      };
    }

    return { allowed: true };
  }

  /**
   * Geração de estudos bíblicos estruturados via IA
   */
  static canGenerateStudy(limits?: PlanLimits): { allowed: boolean; reason?: string } {
    if (!limits) return { allowed: true };

    if (limits.remaining.studyGenerations <= 0) {
      return {
        allowed: false,
        reason: 'Você atingiu o limite técnico diário de geração de estudos. Tente novamente mais tarde.'
      };
    }

    return { allowed: true };
  }

  /**
   * Geração de quizzes bíblicos personalizados
   */
  static canGenerateQuiz(limits?: PlanLimits): { allowed: boolean; reason?: string } {
    if (!limits) return { allowed: true };

    if (limits.remaining.quizGenerations <= 0) {
      return {
        allowed: false,
        reason: 'Você atingiu o limite técnico diário de geração de quizzes. Tente novamente mais tarde.'
      };
    }

    return { allowed: true };
  }

  /**
   * Salvar e criar anotações pessoais
   */
  static canCreateNotes(context?: UserAccessContext): boolean {
    return Boolean(context?.isAuthenticated);
  }

  /**
   * Salvar versículos e estudos nos favoritos
   */
  static canSaveFavorites(context?: UserAccessContext): boolean {
    return Boolean(context?.isAuthenticated);
  }

  /**
   * Acompanhar e salvar progresso de leitura bíblica
   */
  static canTrackProgress(context?: UserAccessContext): boolean {
    return Boolean(context?.isAuthenticated);
  }

  /**
   * Acesso ao painel administrativo e CMS Editorial
   */
  static canAccessAdmin(context?: UserAccessContext): boolean {
    if (!context?.isAuthenticated) return false;
    const role = (context.role || '').toLowerCase();
    return ['admin', 'super_admin', 'editor', 'reviewer'].includes(role);
  }

  /**
   * Criação e edição de conteúdos no CMS
   */
  static canEditContent(context?: UserAccessContext): boolean {
    if (!context?.isAuthenticated) return false;
    const role = (context.role || '').toLowerCase();
    return ['admin', 'super_admin', 'editor', 'content_creator'].includes(role);
  }

  /**
   * Revisão editorial e fact-checking
   */
  static canReviewContent(context?: UserAccessContext): boolean {
    if (!context?.isAuthenticated) return false;
    const role = (context.role || '').toLowerCase();
    return ['admin', 'super_admin', 'reviewer', 'editor'].includes(role);
  }

  /**
   * Publicação oficial no corpus e indexação RAG
   */
  static canPublishContent(context?: UserAccessContext): boolean {
    if (!context?.isAuthenticated) return false;
    const role = (context.role || '').toLowerCase();
    return ['admin', 'super_admin', 'editor'].includes(role);
  }
}
