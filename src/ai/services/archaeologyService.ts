// /src/ai/services/archaeologyService.ts
// ArchaeologyService: Analysis of material culture, epigraphy, inscriptions, and excavations

export class ArchaeologyService {
  public static getPromptGuidelines(themeOrPlace: string): string {
    return `Analise as evidências arqueológicas relacionadas a "${themeOrPlace}".
- Classifique cada descoberta com rigor:
  1) EVIDÊNCIA DIRETA (inscrições com nomes bíblicos como Estela de Tel Dan, Pedra de Pilatos);
  2) EVIDÊNCIA INDIRETA (estratos de destruição, cerâmica, práticas culturais de época);
  3) HIPÓTESE ACADÊMICA (teorias sobre localização de sítios);
  4) DEBATE ACADÊMICO (quando há controvérsia entre maximalistas e minimalistas).
- NUNCA afirme generalizadamente que "a arqueologia provou a Bíblia" sem qualificação técnica do artefato e do sítio arqueológico.`;
  }
}
