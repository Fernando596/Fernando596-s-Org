// /src/knowledge/queryRewriter.ts
// QueryRewriter: Translates and expands user queries into multi-faceted semantic angles

export interface RewrittenQueryAngles {
  originalQuery: string;
  subQueries: string[];
  entityTargets: {
    characters: string[];
    places: string[];
    periods: string[];
    topics: string[];
  };
  suggestedFilters?: {
    entityType?: string;
    period?: string;
  };
}

export class QueryRewriter {
  /**
   * Rewrites and enriches queries into multi-angle search targets
   */
  public static rewriteQuery(query: string): RewrittenQueryAngles {
    const clean = query.trim().toLowerCase();
    const subQueries: string[] = [query.trim()];

    const characters: string[] = [];
    const places: string[] = [];
    const periods: string[] = [];
    const topics: string[] = [];

    // 1. Detect Character references
    if (clean.includes('jesus') || clean.includes('cristo')) {
      characters.push('Jesus');
      topics.push('Messias');
    }
    if (clean.includes('davi') || clean.includes('david')) {
      characters.push('Davi');
      periods.push('Monarquia');
    }
    if (clean.includes('moisés') || clean.includes('moises')) {
      characters.push('Moisés');
      periods.push('Êxodo');
    }
    if (clean.includes('paulo') || clean.includes('saulo')) {
      characters.push('Paulo');
      periods.push('Igreja Primitiva');
    }
    if (clean.includes('abraão') || clean.includes('abraao')) {
      characters.push('Abraão');
      periods.push('Patriarcal');
    }

    // 2. Detect Places
    if (clean.includes('jerusalém') || clean.includes('jerusalem') || clean.includes('sião')) {
      places.push('Jerusalém');
    }
    if (clean.includes('belém') || clean.includes('belem')) {
      places.push('Belém');
    }
    if (clean.includes('cafarnaum')) {
      places.push('Cafarnaum');
    }
    if (clean.includes('babilônia') || clean.includes('babilonia')) {
      places.push('Babilônia');
    }

    // 3. Temporal Context Expansions
    if (clean.includes('época de jesus') || clean.includes('tempo de jesus') || clean.includes('quando jesus morreu') || clean.includes('século i') || clean.includes('seculo 1')) {
      periods.push('first_century');
      subQueries.push('século I');
      subQueries.push('Segundo Templo');
      subQueries.push('Judeia romana');
    }

    if (clean.includes('tempo de davi') || clean.includes('reinado de davi')) {
      periods.push('monarchy');
      subQueries.push('Monarquia Unida');
      subQueries.push('Aliança Davídica');
    }

    if (clean.includes('exílio') || clean.includes('exilio')) {
      periods.push('exile');
      subQueries.push('Exílio Babilônico 586 a.C.');
    }

    // 4. Specific Multi-angle Query Synthesis
    if (characters.includes('Jesus') && places.includes('Jerusalém')) {
      subQueries.push('Jerusalém século I');
      subQueries.push('Jerusalém Segundo Templo');
      subQueries.push('Templo de Jerusalém século I');
      subQueries.push('Judeia romana crucificação Jerusalém');
    }

    if (clean.includes('fariseus') || clean.includes('saduceus') || clean.includes('judaísmo')) {
      subQueries.push('Seitas do Segundo Templo');
      subQueries.push('Pureza ritual e sinagoga');
      topics.push('Segundo Templo');
    }

    if (clean.includes('hesed')) {
      subQueries.push('Hebraico Hesed H2617 amor leal aliança');
      topics.push('Aliança');
    }

    if (clean.includes('metanoia')) {
      subQueries.push('Grego Metanoia G3341 arrependimento conversão');
      topics.push('Arrependimento');
    }

    return {
      originalQuery: query,
      subQueries: Array.from(new Set(subQueries)),
      entityTargets: {
        characters,
        places,
        periods,
        topics,
      },
      suggestedFilters: periods.length > 0 ? { period: periods[0] } : undefined,
    };
  }
}
