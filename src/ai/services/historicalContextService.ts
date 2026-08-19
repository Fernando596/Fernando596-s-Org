// /src/ai/services/historicalContextService.ts
// HistoricalContextService: Sociopolitical and imperial backdrop of biblical periods

export class HistoricalContextService {
  public static getPromptGuidelines(themeOrPassage: string): string {
    return `Analise o contexto histórico e geopolítico de "${themeOrPassage}".
- Responda às 5 perguntas essenciais: Quando foi escrito? Onde se passa? Quem escreveu e para quem? Qual o cenário sociopolítico? Quais os impérios dominantes?
- Explore governantes, tributação, dinâmicas sociais e conflitos de época.
- Mantenha fidelidade aos registros históricos corroborados e evite anacronismos.`;
  }
}
