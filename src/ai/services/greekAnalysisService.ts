// /src/ai/services/greekAnalysisService.ts
// GreekAnalysisService: Lexical and grammatical analysis of New Testament Koine Greek

export class GreekAnalysisService {
  public static getPromptGuidelines(termOrPassage: string): string {
    return `Analise os termos no Grego Koiné do Novo Testamento para "${termOrPassage}".
- Apresente a palavra em grego, lema e transliteração precisa.
- Indique a classe gramatical (verbo, substantivo, preposição), tempo verbal (ex: Aoristo, Perfeito) ou voz (Ativa, Média, Passiva) quando relevante.
- Forneça o número Strong (ex: G3341, G26).
- Explique o uso semântico no corpus joanino, paulino ou sinótico relevante.
- Não crie dados lexicais sem respaldo no vocabulário clássico e koiné do NT.`;
  }
}
