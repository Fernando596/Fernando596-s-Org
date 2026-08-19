// /src/ai/services/sermonService.ts
// SermonService: Homiletical expository sermon outlines

export class SermonService {
  public static getPromptGuidelines(themeOrPassage: string): string {
    return `Estruture um sermão expositivo completo sobre "${themeOrPassage}".
- TÍTULO IMPACTANTE E CRISTOCÊNTRICO
- TEXTO-BASE BÍBLICO E TEMA CENTRAL
- PROPOSIÇÃO TEOLÓGICA (A verdade central a ser comunicada)
- INTRODUÇÃO: Gancho contextual, dilema contemporâneo e ligação com o texto.
- CORPO DO SERMÃO (3 Pontos Principais): Cada um com base exegética, explicação, ilustração e aplicação prática.
- CONCLUSÃO: Recapitulação concisa, apelo de fé e oração pastoral.`;
  }
}
