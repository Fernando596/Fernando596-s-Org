// /src/ai/services/jewishContextService.ts
// JewishContextService: Analysis of Second Temple Judaism, sects, feasts, purity, and synagogue life

export class JewishContextService {
  public static getPromptGuidelines(themeOrPassage: string): string {
    return `Examine o contexto judaico do Segundo Templo para "${themeOrPassage}".
- Aborde as instituições do século I: Sinagogas, Templo de Herodes, Sinédrio.
- Diferencie as posições dos Fariseus (Torá oral, ressurreição), Saduceus (aristocracia sacerdotal), Essênios e Zelotes.
- Destaque práticas de pureza ritual (Mikveh, abluções, comensalidade e santidade à mesa).
- Distinga rigorosamente entre o texto bíblico, o ambiente do Segundo Templo e a literatura rabínica posterior (Mishná/Talmude), evitando anacronismos.`;
  }
}
