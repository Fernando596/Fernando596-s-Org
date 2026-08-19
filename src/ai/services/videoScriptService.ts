// /src/ai/services/videoScriptService.ts
// VideoScriptService: Generating video and documentary scripts for YouTube, Shorts, and Bible lessons

export class VideoScriptService {
  public static getPromptGuidelines(theme: string, format: string = 'YouTube'): string {
    return `Gere um roteiro audiovisual profissional sobre "${theme}" no formato "${format}".
- GANCHO (HOOK): Frase de impacto nos primeiros 5 segundos para prender a atenção.
- INTRODUÇÃO: Apresentação do mistério, história ou dilema teológico.
- SEÇÕES VISUAIS: Blocos com texto da narração e sugestões visuais (efeitos, mapas, artefatos, ilustrações bíblicas).
- TEXTOS BÍBLICOS: Citações pontuais com referências canônicas.
- CHAMADA PARA AÇÃO (CTA): Convite para se inscrever, comentar e estudar a Palavra.`;
  }
}
