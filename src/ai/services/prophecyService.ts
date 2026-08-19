// /src/ai/services/prophecyService.ts
// ProphecyService: Analysis of biblical and messianic prophecies

export class ProphecyService {
  public static getPromptGuidelines(propheticPassage: string): string {
    return `Analise a profecia bíblica em "${propheticPassage}".
- Contexto original histórico e destinatários imediatos.
- Linguagem profética/apocalíptica e seus símbolos de época.
- Cumprimento histórico imediato e/ou cumprimento messiânico em Jesus Cristo.
- Quando existirem diferentes escolas escatológicas (ex: pré-milenismo, amilenismo, pós-milenismo, preterismo), apresente as perspectivas com equilíbrio sem dogmatismo indevido.`;
  }
}
