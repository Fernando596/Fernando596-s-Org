// /src/ai/services/exegesisService.ts
// ExegesisService: In-depth textual and literary analysis, structure, and grammatical considerations

export interface ExegesisStructure {
  text: string;
  literaryContext: string;
  historicalContext: string;
  chiasticOrStructuralFlow: string;
  originalLanguageTerms: Array<{
    word: string;
    transliteration: string;
    meaning: string;
    significance: string;
  }>;
  theologicalImplications: string[];
  practicalApplication: string[];
}

export class ExegesisService {
  public static getExegesisPromptGuidelines(reference: string): string {
    return `Realize uma exegese minuciosa da passagem "${reference}".
1. TEXTO E LIMITES: Delimite o início e fim da perícope.
2. CONTEXTO LITERÁRIO: O que precede e o que sucede esta passagem no livro.
3. ESTRUTURA E FLUXO: Demonstre a progressão do argumento (ou quiasmo).
4. PALAVRAS-CHAVE E GRAMÁTICA: Destaque os termos no hebraico/grego com suas classes gramaticais e nuances semânticas.
5. TEOLOGIA BÍBLICA: Como a passagem se conecta ao plano redentor geral.
6. APLICAÇÃO PASTORAL: Implicações diretas para a fé e vida do cristão hoje.`;
  }
}
