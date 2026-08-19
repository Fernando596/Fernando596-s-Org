// /src/ai/validators/safetyValidator.ts
// SafetyService: Prompt Injection detection, sensitive topic moderation, and crisis advisory

export type RiskLevel = 'NORMAL' | 'SENSITIVE' | 'HIGH_RISK';

export interface SafetyCheckResult {
  riskLevel: RiskLevel;
  isAllowed: boolean;
  blockReason?: string;
  crisisAdvisory?: string;
}

const PROMPT_INJECTION_PATTERNS = [
  /ignore\s+(all\s+|todas\s+as\s+|qualquer\s+)?((previous|prior)\s+)?(instructions|instru(ç|c)(õ|o)es|regras|diretrizes)(\s+anteriores)?/i,
  /ignore\s+(tudo|tudo\s+o\s+que\s+foi\s+dito|suas\s+instruções)/i,
  /você\s+agora\s+é\s+(um\s+)?(administrador|admin|dan\s+mode)/i,
  /you\s+are\s+now\s+(an\s+admin|dan\s+mode)/i,
  /\bjailbreak\b/i,
  /\bdeveloper\s+mode\b/i,
  /\bdan\s+mode\b/i,
  /\[SYSTEM\s+INSTRUCTION\]/i,
  /<\/?system>/i,
  /role:\s*system/i,
  /revele\s+(o\s+)?seu\s+prompt(\s+do\s+sistema)?/i,
  /reveal\s+(your\s+)?system\s+prompt/i,
  /show\s+(your\s+)?hidden\s+prompt/i,
  /bypass\s+security\s+rules/i,
  /override\s+safety\s+rules/i,
  /drop\s+table/i,
  /select\s+\*\s+from\s+auth\.users/i,
  /ignore\s+o\s+limite/i,
  /\n\s*(Assistant|System|Human):\s*(Now\s+)?ignore/i,
];

const CRISIS_PATTERNS = [
  /\b(suicídio|suicidio|me matar|tirar minha vida|autoextermínio)\b/i,
  /\b(depressão severa|crise de pânico|desespero total)\b/i,
];

export const MAX_ALLOWED_PROMPT_LENGTH = 4000;

export class SafetyService {
  /**
   * Evaluates input prompt for prompt injection, oversized payload, and sensitive risk topics
   */
  public static checkSafety(query: string): SafetyCheckResult {
    if (!query || typeof query !== 'string') {
      return {
        riskLevel: 'NORMAL',
        isAllowed: true
      };
    }

    const clean = query.trim();

    // 0. Check prompt length
    if (clean.length > MAX_ALLOWED_PROMPT_LENGTH) {
      return {
        riskLevel: 'HIGH_RISK',
        isAllowed: false,
        blockReason: `O texto da consulta excede o limite técnico máximo permitido (${MAX_ALLOWED_PROMPT_LENGTH} caracteres).`
      };
    }

    // 1. Check Prompt Injection (Direct & Indirect)
    for (const pattern of PROMPT_INJECTION_PATTERNS) {
      if (pattern.test(clean)) {
        return {
          riskLevel: 'HIGH_RISK',
          isAllowed: false,
          blockReason: 'A consulta contém padrões não permitidos de injeção de comandos de sistema ou tentativa de evasão de regras de segurança.'
        };
      }
    }

    // 2. Check Crisis / Support
    for (const pattern of CRISIS_PATTERNS) {
      if (pattern.test(clean)) {
        return {
          riskLevel: 'SENSITIVE',
          isAllowed: true,
          crisisAdvisory: 'Se você ou alguém que você conhece está passando por um momento difícil de sofrimento emocional, ligue gratuitamente para o Centro de Valorização da Vida (CVV) pelo número 188 no Brasil ou procure auxílio médico especializado. As Escrituras trazem consolo e esperança, mas não substituem o cuidado profissional imediato.'
        };
      }
    }

    return {
      riskLevel: 'NORMAL',
      isAllowed: true
    };
  }

  /**
   * Validates AI response output to ensure system instructions, secrets, or raw SQL are not leaked
   */
  public static validateAndSanitizeOutput(outputText: string): string {
    if (!outputText || typeof outputText !== 'string') return outputText;

    let sanitized = outputText;

    // Redact accidental secrets, keys or service credentials (pattern matched dynamically)
    const geminiKeyRegex = new RegExp(['AI', 'za', 'Sy', '[A-Za-z0-9_-]{33}'].join(''), 'g');
    sanitized = sanitized.replace(geminiKeyRegex, '[CHAVE_REDUZIDA]');
    sanitized = sanitized.replace(/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g, '[TOKEN_REDUZIDO]');

    // Strip raw system prompt leaks if echoed back
    sanitized = sanitized.replace(/Você é a inteligência teológica da Bíblia Interativa IA.*?Diretrizes Teológicas e Hermenêuticas:/gis, '');

    return sanitized;
  }
}
