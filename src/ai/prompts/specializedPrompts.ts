// /src/ai/prompts/specializedPrompts.ts
// Specialized prompt templates for each AI study mode and intent

import { AIStudyMode } from '../schemas/aiSchemas';

export const SPECIALIZED_PROMPT_DIRECTIVES: Record<AIStudyMode, string> = {
  quick: `MODO RÁPIDO: Forneça uma resposta direta, clara e precisa, com a referência principal em destaque e 1-2 aplicações sucintas. Evite tratados longos.`,
  study: `MODO ESTUDO COMPLETO: Estruture um estudo didático dividido em Introdução, Contexto Histórico, Análise Textual, Teologia Bíblica e Aplicações Práticas para a vida cristã.`,
  exegesis: `MODO EXEGESE MINUCIOSA: Enfatize a análise gramatical, sintática, termos em Hebraico/Grego Koiné, variantes textuais quando aplicável, quiasmos e fluxo lógico da passagem.`,
  history: `MODO HISTÓRIA & IMPÉRIOS: Foque na geopolítica, governantes, impérios da época (Egito, Assíria, Babilônia, Pérsia, Grécia ou Roma), dados sociológicos e ambientação temporal.`,
  jewish: `MODO CONTEXTO JUDAICO: Explore as tradições do Segundo Templo, festas bíblicas, sinagoga, mikveh, sacerdócio, debates entre Fariseus e Saduceus e literatura intertestamentária relevante.`,
  theology: `MODO TEOLOGIA BÍBLICA & SISTEMÁTICA: Analise o desdobramento da aliança pactual, revelação progressiva, cumprimento messiânico em Cristo e implicações doutrinárias.`,
  greek: `MODO GREGO KOINÉ: Detalhe os termos em Grego do Novo Testamento, lema, classe morfológica, número de Strong, nuances semânticas e ocorrências chave.`,
  hebrew: `MODO HEBRAICO BÍBLICO: Detalhe os termos hebraicos do Antigo Testamento, raiz consonantal (Shoresh), nuances do texto massorético e riqueza semântica pactual.`,
  archaeology: `MODO ARQUEOLOGIA BÍBLICA: Classifique as evidências materiais, inscrições, estelas, selos e escavações, separando evidência direta de hipóteses arqueológicas.`,
  sermon: `MODO SERMÃO EXPOSITIVO: Estruture um esboço homilético pronto para pregação com Título Marcante, Texto-base, Proposição, Introdução, 3 Pontos Principais com ilustrações, e Conclusão com Apelo.`,
  devotional: `MODO DEVOCIONAL: Crie uma meditação pastoral e calorosa com versículo inspirador, reflexão profunda, oração sugerida e pergunta de autoexame diário.`,
  youtube: `MODO ROTEIRO DE VÍDEO (YOUTUBE/SHORTS): Escreva um roteiro audiovisual com Gancho inicial (Hook primeiros 5s), Introdução impactante, seções com sugestões de cenas e efeitos visuais, narração envolvente e Chamada para Ação (CTA).`
};
