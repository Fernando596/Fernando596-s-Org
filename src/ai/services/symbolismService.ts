// /src/ai/services/symbolismService.ts
// SymbolismService: Typological and symbolic biblical analysis

export class SymbolismService {
  public static getPromptGuidelines(symbolOrTheme: string): string {
    return `Analise os símbolos e a tipologia bíblica em "${symbolOrTheme}".
- Separe: 1) SIMBOLISMO EXPLÍCITO NO TEXTO; 2) INTERTEXTUALIDADE; 3) TIPOLOGIA CRISTOLÓGICA (sombra vs realidade em Cristo); 4) APLICAÇÃO.
- Evite alegorizações arbitrárias sem respaldo no texto bíblico.`;
  }
}
