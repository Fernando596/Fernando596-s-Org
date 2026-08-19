// /src/ai/services/crossReferenceService.ts
// CrossReferenceService: Linking thematic, lexical, and typological biblical passages

export interface CrossRefLink {
  passage: string;
  type: 'direct' | 'thematic' | 'lexical' | 'historical' | 'typological' | 'prophetic';
  reason: string;
}

export class CrossReferenceService {
  public static getPromptGuidelines(passage: string): string {
    return `Forneça as principais referências cruzadas para "${passage}", classificando cada uma por tipo: direta, temática, léxica, histórica, tipológica ou profética.`;
  }
}
