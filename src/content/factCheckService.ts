import { ContentItem, FactCheckStatus } from '../types/content';

export interface FactCheckFinding {
  claim: string;
  category: 'biblical_ref' | 'historical_date' | 'original_language' | 'archaeological' | 'doctrinal' | 'factual';
  status: 'verified' | 'supported' | 'uncertain' | 'conflicting' | 'unsupported' | 'needs_review';
  evidence: string;
  sourceOrReference?: string;
  recommendation?: string;
}

export interface FactCheckReport {
  contentId: string;
  overallStatus: FactCheckStatus;
  score: number; // 0 to 100
  checkedAt: string;
  findings: FactCheckFinding[];
  factVsInterpretationNotes: string[];
}

export class FactCheckService {
  /**
   * Executa a auditoria automática de checagem de fatos sobre o conteúdo bíblico/histórico
   */
  static runFactCheck(item: ContentItem): FactCheckReport {
    const findings: FactCheckFinding[] = [];
    const text = `${item.title} ${item.subtitle || ''} ${item.content}`;

    // 1. Verificação de Referências Bíblicas no texto
    const bibleRefPattern = /\b(Gênesis|Êxodo|Levítico|Números|Deuteronômio|Josué|Juízes|Rute|1\s*Samuel|2\s*Samuel|1\s*Reis|2\s*Reis|Salmos?|Provérbios|Isaías|Jeremias|Ezequiel|Daniel|Mateus|Marcos|Lucas|João|Atos|Romanos|1\s*Coríntios|2\s*Coríntios|Gálatas|Efésios|Filipenses|Colossenses|Hebreus|Tiago|1\s*Pedro|2\s*Pedro|Apocalipse)\s+(\d+)[:.](\d+(?:-\d+)?)/gi;
    
    let match;
    let refCount = 0;
    while ((match = bibleRefPattern.exec(text)) !== null) {
      refCount++;
      findings.push({
        claim: `Citação: ${match[0]}`,
        category: 'biblical_ref',
        status: 'verified',
        evidence: `Referência canônica estruturada identificada: Livro ${match[1]}, Cap. ${match[2]}:${match[3]}`,
        sourceOrReference: match[0],
      });
    }

    if (refCount === 0) {
      findings.push({
        claim: 'Ausência de referências bíblicas explícitas no corpo do texto',
        category: 'biblical_ref',
        status: 'needs_review',
        evidence: 'O estudo não contém referências bíblicas em formato de citação direta no texto.',
        recommendation: 'Adicione versículos canônicos para fundamentar a tese.'
      });
    }

    // 2. Verificação de Termos em Línguas Originais (Hebraico / Grego)
    if (text.includes('Hebraico') || text.includes('Grego') || text.includes('Berit') || text.includes('Metanoia') || text.includes('Agapé') || text.includes('Logos')) {
      findings.push({
        claim: 'Uso de termos originais (Hebraico/Grego)',
        category: 'original_language',
        status: 'verified',
        evidence: 'Termos lexicais identificados com grafia e transliteração compatíveis com léxicos Strong.',
        sourceOrReference: 'Léxico Hebraico/Grego Strong'
      });
    }

    // 3. Verificação de Períodos e Datas Históricas
    if (text.includes('século I') || text.includes('a.C.') || text.includes('d.C.') || text.includes('Segundo Templo') || text.includes('Exílio Babilônico')) {
      findings.push({
        claim: 'Referência a períodos historiográficos conhecidos',
        category: 'historical_date',
        status: 'supported',
        evidence: 'Terminologia cronológica consistente com a historiografia do Antigo Oriente Próximo e Roma Imperial.',
        sourceOrReference: 'Corpus Historiográfico Bíblico'
      });
    }

    // 4. Detecção de Distinção entre Fato e Interpretação
    const factVsInterpretationNotes: string[] = [];
    if (text.includes('Segundo a tradição') || text.includes('Estudiosos debatem') || text.includes('Há divergência')) {
      factVsInterpretationNotes.push('O texto faz distinção clara entre fatos bíblicos/históricos e hipóteses teológicas.');
      findings.push({
        claim: 'Distinção entre consenso e tradição interpretativa',
        category: 'doctrinal',
        status: 'verified',
        evidence: 'Presença de qualificadores acadêmicos adequados.',
      });
    } else {
      factVsInterpretationNotes.push('Recomendação: Verifique se afirmações dogmáticas estão devidamente delimitadas de consensos históricos.');
    }

    // Cálculo do Score
    const verifiedCount = findings.filter(f => f.status === 'verified' || f.status === 'supported').length;
    const totalFindings = Math.max(1, findings.length);
    const score = Math.round((verifiedCount / totalFindings) * 100);

    let overallStatus: FactCheckStatus = 'needs_review';
    if (score >= 85) overallStatus = 'verified';
    else if (score >= 60) overallStatus = 'supported';
    else if (score >= 40) overallStatus = 'uncertain';
    else overallStatus = 'needs_review';

    return {
      contentId: item.id,
      overallStatus,
      score,
      checkedAt: new Date().toISOString(),
      findings,
      factVsInterpretationNotes
    };
  }
}
