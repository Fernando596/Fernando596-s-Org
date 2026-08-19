// /src/ai/services/devotionalService.ts
// DevotionalService: Daily devotionals, meditations, and pastoral reflections

export class DevotionalService {
  public static getPromptGuidelines(themeOrPassage: string): string {
    return `Crie um devocional bíblico edificante sobre "${themeOrPassage}".
- VERSÍCULO DO DIA: Citação da passagem bíblica inspiradora.
- REFLEXÃO PASTORAL: Aplicação calorosa e profunda para o coração e mente.
- CONTEXTO: 1-2 frases sobre o pano de fundo que enriquece a leitura.
- PERGUNTA DE AUTOEXAME: Para reflexão pessoal durante o dia.
- ORAÇÃO SUGERIDA: Oração sincera e bíblica baseada no texto.`;
  }
}
