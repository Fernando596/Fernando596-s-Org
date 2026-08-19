// /src/ai/services/hebrewAnalysisService.ts
// HebrewAnalysisService: Lexical analysis of Old Testament Hebrew & Aramaic terms

export class HebrewAnalysisService {
  public static getPromptGuidelines(termOrPassage: string): string {
    return `Analise os termos no Hebraico Bíblico para "${termOrPassage}".
- Identifique a palavra em caracteres hebraicos (com e sem massoréticos quando aplicável).
- Forneça a transliteração fidedigna e a raiz consonantal (Shoresh).
- Indique o número no léxico Strong (ex: H2617).
- Explique o campo semântico no Antigo Testamento e como ele ilumina o texto.
- NUNCA invente transliterações. Se houver divergência textual nos manuscritos, mencione explicitamente.`;
  }
}
