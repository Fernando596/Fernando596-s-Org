// /src/ai/services/quizGenerationService.ts
// QuizGenerationService: Generates challenging and engaging biblical quizzes

export interface QuizGeneratedItem {
  question: string;
  options: string[];
  correct_option_index: number;
  explanation: string;
  reference: string;
  difficulty: 'facil' | 'medio' | 'dificil' | 'mestre';
}

export class QuizGenerationService {
  public static getPromptGuidelines(topic: string, count: number = 5, difficulty: string = 'medio'): string {
    return `Gere um quiz bíblico desafiador com ${count} perguntas sobre "${topic}" no nível "${difficulty}".
- Para cada pergunta, forneça 4 alternativas plausíveis.
- Indique o índice da resposta correta (0 a 3).
- Explique detalhadamente a razão teológica e cite a referência bíblica canônica exata.
- NUNCA revele a resposta correta no enunciado.`;
  }
}
