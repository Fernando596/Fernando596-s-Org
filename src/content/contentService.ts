import { 
  ContentItem, 
  ContentCategory, 
  ContentTag, 
  ContentSeries, 
  ContentVersion, 
  ContentEditorialComment, 
  ContentAuditLog,
  ContentFilterParams,
  ContentStatus,
  FactCheckStatus
} from '../types/content';

const STORAGE_KEYS = {
  ITEMS: 'biblia_cms_content_items',
  CATEGORIES: 'biblia_cms_categories',
  TAGS: 'biblia_cms_tags',
  SERIES: 'biblia_cms_series',
  VERSIONS: 'biblia_cms_versions',
  COMMENTS: 'biblia_cms_comments',
  AUDIT: 'biblia_cms_audit',
  GAPS: 'biblia_cms_gaps',
};

// Seed inicial para o CMS
const INITIAL_CATEGORIES: ContentCategory[] = [
  { id: 'cat-1', name: 'Antigo Testamento', slug: 'antigo-testamento', description: 'Estudos e artigos sobre o AT', icon: 'Scroll', sortOrder: 1, isActive: true },
  { id: 'cat-2', name: 'Novo Testamento', slug: 'novo-testamento', description: 'Estudos sobre Evangelhos e Epístolas', icon: 'BookOpen', sortOrder: 2, isActive: true },
  { id: 'cat-3', name: 'História & Arqueologia', slug: 'historia-arqueologia', description: 'Contexto do Antigo Oriente e Roma', icon: 'Landmark', sortOrder: 3, isActive: true },
  { id: 'cat-4', name: 'Teologia Sistemática', slug: 'teologia-sistematica', description: 'Doutrinas bíblicas fundamentais', icon: 'GraduationCap', sortOrder: 4, isActive: true },
  { id: 'cat-5', name: 'Contexto Judaico & Festas', slug: 'contexto-judaico', description: 'Costumes e festas bíblicas', icon: 'Flame', sortOrder: 5, isActive: true },
  { id: 'cat-6', name: 'Devocionais & Vida Cristã', slug: 'devocionais', description: 'Reflexões e aplicações práticas', icon: 'Heart', sortOrder: 6, isActive: true }
];

const INITIAL_TAGS: ContentTag[] = [
  { id: 'tag-1', name: 'Páscoa', slug: 'pascoa', category: 'festas' },
  { id: 'tag-2', name: 'Segundo Templo', slug: 'segundo-templo', category: 'historia' },
  { id: 'tag-3', name: 'Exegese', slug: 'exegese', category: 'teologia' },
  { id: 'tag-4', name: 'Justificação', slug: 'justificacao', category: 'doutrina' },
  { id: 'tag-5', name: 'Aliança', slug: 'alianca', category: 'doutrina' },
  { id: 'tag-6', name: 'Jerusalém', slug: 'jerusalem', category: 'geografia' },
  { id: 'tag-7', name: 'Hebraico', slug: 'hebraico', category: 'linguistica' },
  { id: 'tag-8', name: 'Grego', slug: 'grego', category: 'linguistica' }
];

const INITIAL_ITEMS: ContentItem[] = [
  {
    id: 'item-1',
    contentType: 'bible_study',
    title: 'A Aliança Abraâmica em Gênesis 15: Promessa, Rito de Sangue e Cumprimento',
    slug: 'alianca-abraamica-genesis-15',
    subtitle: 'Uma análise histórico-gramatical do pacto incondicional da graça',
    summary: 'Estudo aprofundado sobre o ritual das metades dos animais em Bereshit 15, o termo hebraico Berit e a justificação pela fé retomada em Romanos 4.',
    excerpt: 'Em Gênesis 15, Deus passa sozinho entre os animais partidos, assumindo a responsabilidade do pacto.',
    content: `# A Aliança Abraâmica: A Promessa Incondicional da Graça

## 1. Introdução e Texto-Base
**Texto Bíblico:** Gênesis 15:1-21  
A passagem de Gênesis 15 é um dos pontos nodais de toda a revelação bíblica. É aqui que encontramos a primeira menção explícita da palavra **crer** (*aman*) e da imputação de **justiça** (*tsedaqah*) no Antigo Testamento.

## 2. Contexto Histórico e Práticas do Antigo Oriente Próximo
No segundo milênio a.C., tratados entre soberanos e vassalos ou alianças de sangue envolviam o costume de partir animais ao meio (*karat berit* = literalmente "cortar uma aliança"). Os participantes caminhavam entre os pedaços, declarando solenemente que aceitavam o juízo se violassem o pacto.

## 3. O Mistério Teofânico: Deus Passa Sozinho
O aspecto revolucionário de Gênesis 15:17 é que Abraão não atravessa as metades. Apenas o **fogareiro fumegante** e a **tocha de fogo** (símbolos da presença de Deus) passam entre os animais. Deus assume a garantia da promessa.

## 4. Análise Lexical dos Termos Originais
- **Berit (בְּרִית):** Aliança vinculante com obrigações solenes.
- **Aman (אָמַן):** Raiz hebraica de "Amém". Significa apoiar-se com firmeza, confiar irrestritamente.
- **Tsedaqah (צְדָקָה):** Conformidade com o padrão divino; justiça concedida por graça.

## 5. Aplicação no Novo Testamento
O apóstolo Paulo cita Gênesis 15:6 como o alicerce de Romanos 4:3 e Gálatas 3:6. No Calvário, Cristo tomou sobre Si a maldição da aliança quebrada.`,
    status: 'published',
    visibility: 'public',
    isPremium: false,
    featured: true,
    authorName: 'Comissão Editorial Bíblia Interativa',
    categoryId: 'cat-1',
    categoryName: 'Antigo Testamento',
    difficultyLevel: 'intermediario',
    readingTimeMinutes: 7,
    qualityScore: 94,
    aiQualityScore: 92,
    humanReviewScore: 96,
    factCheckStatus: 'verified',
    tags: ['Aliança', 'Justificação', 'Exegese', 'Hebraico'],
    bibleReferences: [
      { bookId: 'GEN', bookName: 'Gênesis', chapterStart: 15, verseStart: 1, chapterEnd: 15, verseEnd: 21, referenceType: 'primary', contextNote: 'Texto-base da aliança' },
      { bookId: 'ROM', bookName: 'Romanos', chapterStart: 4, verseStart: 1, chapterEnd: 4, verseEnd: 5, referenceType: 'fulfillment', contextNote: 'Citação paulina da justificação' }
    ],
    sources: [
      { sourceName: 'Instituições de Israel no Antigo Testamento', author: 'Roland de Vaux', year: 2004, sourceTier: 3, sourceType: 'academic', confidenceLevel: 'high' },
      { sourceName: 'Ancient Orient and Old Testament', author: 'K. A. Kitchen', year: 1966, sourceTier: 3, sourceType: 'historical', confidenceLevel: 'high' }
    ],
    entities: [
      { entityType: 'character', entityId: 'abraham', entityName: 'Abraão', relevanceScore: 1.0 },
      { entityType: 'theological_concept', entityId: 'alianca', entityName: 'Aliança da Graça', relevanceScore: 0.95 }
    ],
    publishedAt: '2026-03-01T10:00:00Z',
    createdAt: '2026-02-28T14:30:00Z',
    updatedAt: '2026-03-01T10:00:00Z'
  },
  {
    id: 'item-2',
    contentType: 'historical_context',
    title: 'Jerusalém nos Dias de Jesus: Geopolítica, Saduceus e a Ocupação Romana',
    slug: 'jerusalem-dias-de-jesus-geopolitica-romana',
    subtitle: 'A complexa dinâmica entre o Sinédrio, a Guarda Antonia e o Templo Herodiano',
    summary: 'Panorama historiográfico detalhado do primeiro século na Judeia, destacando a tensão entre sacerdotes saduceus e governadores romanos.',
    content: `# Jerusalém no Século I: Fé sob a Sombra de Roma

## 1. O Cenário Urbano e Político
No primeiro terço do século I d.C., Jerusalém era uma metrópole cosmopolita e o centro espiritual de milhões de judeus dispersos pelo Império Romano. Governada administrativamente por um prefeito romano sediado em Cesareia Marítima (como Pôncio Pilatos), a cidade mantinha uma aristocracia sacerdotal encabeçada pela família de Anás e Caifás.

## 2. A Fortaleza Antônia e o Templo
A imponente Fortaleza Antônia ficava encostada no canto noroeste da esplanada do Templo, permitindo que a guarnição romana monitorasse instantaneamente qualquer tumulto nos pátios durante as grandes festas de peregrinação.

## 3. As Facções Religiosas
- **Saduceus:** Controlavam o sumo sacerdócio, colaboravam com Roma e rejeitavam a tradição oral dos anciãos.
- **Fariseus:** Focavam na piedade popular, pureza na mesa e estudo da Torá.
- **Zelotes:** Defendiam insurreição armada contra o tributo de César.
- **Essênios:** Viveram em comunidades separadas (como Qumran), considerando o sacerdócio de Jerusalém corrompido.`,
    status: 'published',
    visibility: 'premium',
    isPremium: true,
    featured: true,
    authorName: 'Dr. Lucas Ferreira (Historiador)',
    categoryId: 'cat-3',
    categoryName: 'História & Arqueologia',
    difficultyLevel: 'avancado',
    readingTimeMinutes: 10,
    qualityScore: 96,
    aiQualityScore: 94,
    humanReviewScore: 98,
    factCheckStatus: 'verified',
    tags: ['Segundo Templo', 'Jerusalém', 'História'],
    publishedAt: '2026-03-05T08:00:00Z',
    createdAt: '2026-03-02T11:00:00Z',
    updatedAt: '2026-03-05T08:00:00Z'
  },
  {
    id: 'item-3',
    contentType: 'devotional',
    title: 'O Bom Pastor e a Voz que Conhecemos: Meditação em João 10',
    slug: 'o-bom-pastor-joao-10',
    subtitle: 'Segurança, intimidade e descanso na liderança de Cristo',
    summary: 'Reflexão pastoral baseada na metáfora do aprisco no Oriente Médio e no cuidado infalível do Bom Pastor.',
    content: `# O Bom Pastor: Cuidado Infalível em Meio ao Deserto

## Versículo do Dia
> *"As minhas ovelhas ouvem a minha voz; eu as conheço, e elas me seguem."* — João 10:27

## Reflexão
No antigo Oriente Próximo, o pastor não conduzia seu rebanho atrás de si com chicotes; ele caminhava à frente, cantando ou chamando cada ovelha pelo nome. As ovelhas conheciam o timbre exato do seu pastor e recusavam-se a seguir um estranho.

Em um mundo repleto de ruídos e exigências, a voz de Jesus nos chama para pastos verdejantes e águas tranquilas.

## Oração
*Senhor Jesus, sintoniza nossos corações à Tua voz. Guarda nossa mente contra as distrações do mundo e dá-nos a paz de descansar sob Teu cajado protetor. Amém.*`,
    status: 'published',
    visibility: 'free',
    isPremium: false,
    featured: false,
    authorName: 'Equipe Pastoral',
    categoryId: 'cat-6',
    categoryName: 'Devocionais & Vida Cristã',
    difficultyLevel: 'iniciante',
    readingTimeMinutes: 4,
    qualityScore: 88,
    aiQualityScore: 86,
    humanReviewScore: 90,
    factCheckStatus: 'verified',
    tags: ['Devocional', 'Cristologia'],
    publishedAt: '2026-03-10T06:00:00Z',
    createdAt: '2026-03-09T18:00:00Z',
    updatedAt: '2026-03-10T06:00:00Z'
  }
];

export class ContentService {
  // --- Leitura e Inicialização ---
  private static getStored<T>(key: string, fallback: T): T {
    try {
      const data = localStorage.getItem(key);
      if (!data) return fallback;
      return JSON.parse(data) as T;
    } catch {
      return fallback;
    }
  }

  private static setStored<T>(key: string, val: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.warn('Erro ao salvar no localStorage:', e);
    }
  }

  static getCategories(): ContentCategory[] {
    return this.getStored<ContentCategory[]>(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  }

  static getTags(): ContentTag[] {
    return this.getStored<ContentTag[]>(STORAGE_KEYS.TAGS, INITIAL_TAGS);
  }

  static getSeries(): ContentSeries[] {
    return this.getStored<ContentSeries[]>(STORAGE_KEYS.SERIES, []);
  }

  static getItems(params?: ContentFilterParams): { items: ContentItem[]; total: number } {
    let items = this.getStored<ContentItem[]>(STORAGE_KEYS.ITEMS, INITIAL_ITEMS);

    if (params) {
      if (params.type) {
        items = items.filter(i => i.contentType === params.type);
      }
      if (params.status) {
        items = items.filter(i => i.status === params.status);
      }
      if (params.category) {
        items = items.filter(i => i.categoryId === params.category || i.categoryName === params.category);
      }
      if (params.difficulty) {
        items = items.filter(i => i.difficultyLevel === params.difficulty);
      }
      if (params.isPremium !== undefined) {
        items = items.filter(i => i.isPremium === params.isPremium);
      }
      if (params.tag) {
        items = items.filter(i => i.tags?.includes(params.tag!));
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        items = items.filter(i => 
          i.title.toLowerCase().includes(q) ||
          i.summary?.toLowerCase().includes(q) ||
          i.content.toLowerCase().includes(q)
        );
      }
    }

    const total = items.length;
    const page = params?.page || 1;
    const limit = params?.limit || 50;
    const start = (page - 1) * limit;
    const paginated = items.slice(start, start + limit);

    return { items: paginated, total };
  }

  static getItemById(id: string): ContentItem | null {
    const items = this.getItems().items;
    return items.find(i => i.id === id) || null;
  }

  static getItemBySlug(slug: string): ContentItem | null {
    const items = this.getItems().items;
    return items.find(i => i.slug === slug) || null;
  }

  // --- Criação e Edição ---
  static createItem(itemData: Partial<ContentItem>, authorName: string = 'Redação'): ContentItem {
    const items = this.getStored<ContentItem[]>(STORAGE_KEYS.ITEMS, INITIAL_ITEMS);
    
    const slug = itemData.slug || itemData.title?.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '') || `item-${Date.now()}`;

    // Calcular quality score preliminar
    const qualityScore = this.calculateQualityScore(itemData);

    const newItem: ContentItem = {
      id: itemData.id || `item-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      contentType: itemData.contentType || 'article',
      title: itemData.title || 'Sem título',
      slug,
      subtitle: itemData.subtitle || '',
      summary: itemData.summary || '',
      excerpt: itemData.excerpt || '',
      content: itemData.content || '',
      status: itemData.status || 'draft',
      visibility: itemData.visibility || 'public',
      isPremium: Boolean(itemData.isPremium),
      featured: Boolean(itemData.featured),
      authorName: itemData.authorName || authorName,
      categoryId: itemData.categoryId,
      categoryName: itemData.categoryName,
      difficultyLevel: itemData.difficultyLevel || 'intermediario',
      readingTimeMinutes: itemData.readingTimeMinutes || Math.max(1, Math.ceil((itemData.content?.split(' ').length || 100) / 200)),
      qualityScore,
      aiQualityScore: itemData.aiQualityScore || 0,
      humanReviewScore: itemData.humanReviewScore || 0,
      factCheckStatus: itemData.factCheckStatus || 'needs_review',
      tags: itemData.tags || [],
      bibleReferences: itemData.bibleReferences || [],
      sources: itemData.sources || [],
      entities: itemData.entities || [],
      metadata: itemData.metadata || {},
      publishedAt: itemData.status === 'published' ? new Date().toISOString() : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    items.unshift(newItem);
    this.setStored(STORAGE_KEYS.ITEMS, items);

    // Registrar versão inicial
    this.createVersion(newItem.id, newItem, 'Criação inicial do conteúdo');

    // Registrar log de auditoria
    this.logAudit(newItem.id, 'create', undefined, newItem.status, { title: newItem.title });

    return newItem;
  }

  static updateItem(id: string, updates: Partial<ContentItem>, editorName: string = 'Editor'): ContentItem | null {
    const items = this.getStored<ContentItem[]>(STORAGE_KEYS.ITEMS, INITIAL_ITEMS);
    const index = items.findIndex(i => i.id === id);
    if (index === -1) return null;

    const oldItem = items[index];
    const newStatus = updates.status || oldItem.status;
    const isNowPublished = newStatus === 'published' && oldItem.status !== 'published';

    const merged: ContentItem = {
      ...oldItem,
      ...updates,
      qualityScore: this.calculateQualityScore({ ...oldItem, ...updates }),
      publishedAt: isNowPublished ? new Date().toISOString() : (updates.publishedAt || oldItem.publishedAt),
      updatedAt: new Date().toISOString()
    };

    items[index] = merged;
    this.setStored(STORAGE_KEYS.ITEMS, items);

    // Versionamento se o conteúdo foi alterado
    if (updates.content && updates.content !== oldItem.content) {
      this.createVersion(merged.id, merged, `Edição por ${editorName}`);
    }

    // Auditoria
    if (oldItem.status !== newStatus) {
      this.logAudit(merged.id, 'status_change', oldItem.status, newStatus, { changedBy: editorName });
    } else {
      this.logAudit(merged.id, 'edit', oldItem.status, merged.status, { changedBy: editorName });
    }

    return merged;
  }

  static deleteItem(id: string, hardDelete: boolean = false): boolean {
    const items = this.getStored<ContentItem[]>(STORAGE_KEYS.ITEMS, INITIAL_ITEMS);
    if (hardDelete) {
      const filtered = items.filter(i => i.id !== id);
      this.setStored(STORAGE_KEYS.ITEMS, filtered);
      this.logAudit(id, 'hard_delete');
      return true;
    } else {
      const item = items.find(i => i.id === id);
      if (!item) return false;
      item.status = 'archived';
      item.archivedAt = new Date().toISOString();
      item.updatedAt = new Date().toISOString();
      this.setStored(STORAGE_KEYS.ITEMS, items);
      this.logAudit(id, 'archive', undefined, 'archived');
      return true;
    }
  }

  static duplicateItem(id: string, authorName: string = 'Redação'): ContentItem | null {
    const original = this.getItemById(id);
    if (!original) return null;

    const copyData: Partial<ContentItem> = {
      ...original,
      id: undefined,
      title: `${original.title} (Cópia)`,
      slug: `${original.slug}-copia-${Date.now()}`,
      status: 'draft',
      publishedAt: undefined,
      authorName
    };

    return this.createItem(copyData, authorName);
  }

  // --- Versionamento ---
  static getVersions(contentId: string): ContentVersion[] {
    const allVersions = this.getStored<ContentVersion[]>(STORAGE_KEYS.VERSIONS, []);
    return allVersions.filter(v => v.contentId === contentId).sort((a, b) => b.versionNumber - a.versionNumber);
  }

  private static createVersion(contentId: string, item: ContentItem, changeReason: string): void {
    const allVersions = this.getStored<ContentVersion[]>(STORAGE_KEYS.VERSIONS, []);
    const itemVersions = allVersions.filter(v => v.contentId === contentId);
    const nextVersionNum = itemVersions.length > 0 ? Math.max(...itemVersions.map(v => v.versionNumber)) + 1 : 1;

    const version: ContentVersion = {
      id: `ver-${Date.now()}-${nextVersionNum}`,
      contentId,
      versionNumber: nextVersionNum,
      title: item.title,
      subtitle: item.subtitle,
      summary: item.summary,
      content: item.content,
      metadata: item.metadata,
      changeReason,
      createdAt: new Date().toISOString()
    };

    allVersions.unshift(version);
    this.setStored(STORAGE_KEYS.VERSIONS, allVersions);
  }

  // --- Comentários Editoriais ---
  static getComments(contentId: string): ContentEditorialComment[] {
    const comments = this.getStored<ContentEditorialComment[]>(STORAGE_KEYS.COMMENTS, []);
    return comments.filter(c => c.contentId === contentId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  static addComment(contentId: string, commentText: string, authorName: string = 'Revisor', severity: 'info' | 'minor' | 'major' | 'critical' = 'info'): ContentEditorialComment {
    const comments = this.getStored<ContentEditorialComment[]>(STORAGE_KEYS.COMMENTS, []);
    const newComment: ContentEditorialComment = {
      id: `comm-${Date.now()}`,
      contentId,
      authorName,
      comment: commentText,
      severity,
      status: 'open',
      isResolved: false,
      createdAt: new Date().toISOString()
    };

    comments.unshift(newComment);
    this.setStored(STORAGE_KEYS.COMMENTS, comments);
    return newComment;
  }

  static resolveComment(commentId: string, resolvedByName: string = 'Editor'): boolean {
    const comments = this.getStored<ContentEditorialComment[]>(STORAGE_KEYS.COMMENTS, []);
    const comment = comments.find(c => c.id === commentId);
    if (!comment) return false;
    comment.isResolved = true;
    comment.status = 'resolved';
    comment.resolvedAt = new Date().toISOString();
    this.setStored(STORAGE_KEYS.COMMENTS, comments);
    return true;
  }

  // --- Auditoria ---
  static getAuditLogs(contentId?: string): ContentAuditLog[] {
    const logs = this.getStored<ContentAuditLog[]>(STORAGE_KEYS.AUDIT, []);
    if (contentId) {
      return logs.filter(l => l.contentId === contentId);
    }
    return logs;
  }

  private static logAudit(contentId: string, action: string, previousStatus?: string, newStatus?: string, changes?: Record<string, any>): void {
    const logs = this.getStored<ContentAuditLog[]>(STORAGE_KEYS.AUDIT, []);
    const log: ContentAuditLog = {
      id: `audit-${Date.now()}`,
      contentId,
      action,
      previousStatus,
      newStatus,
      changes,
      createdAt: new Date().toISOString()
    };
    logs.unshift(log);
    this.setStored(STORAGE_KEYS.AUDIT, logs.slice(0, 500)); // Limitar a 500 logs
  }

  // --- Cálculo de Quality Score (0 a 100) ---
  static calculateQualityScore(item: Partial<ContentItem>): number {
    let score = 0;

    // Título e resumo estruturados (15 pts)
    if (item.title && item.title.length > 10) score += 8;
    if (item.summary && item.summary.length > 30) score += 7;

    // Conteúdo substancial (25 pts)
    const wordCount = item.content ? item.content.split(/\s+/).length : 0;
    if (wordCount >= 500) score += 25;
    else if (wordCount >= 250) score += 15;
    else if (wordCount >= 100) score += 8;

    // Referências bíblicas (20 pts)
    const refsCount = item.bibleReferences?.length || 0;
    if (refsCount >= 3) score += 20;
    else if (refsCount >= 1) score += 12;

    // Fontes acadêmicas e históricas (20 pts)
    const sourcesCount = item.sources?.length || 0;
    if (sourcesCount >= 2) score += 20;
    else if (sourcesCount === 1) score += 12;

    // Fact-check status (15 pts)
    if (item.factCheckStatus === 'verified') score += 15;
    else if (item.factCheckStatus === 'supported') score += 10;
    else if (item.factCheckStatus === 'needs_review') score += 5;

    // Entidades associadas (5 pts)
    if (item.entities && item.entities.length > 0) score += 5;

    return Math.min(100, score);
  }

  // --- Estatísticas para o Dashboard CMS ---
  static getCMSStats() {
    const items = this.getStored<ContentItem[]>(STORAGE_KEYS.ITEMS, INITIAL_ITEMS);
    
    return {
      total: items.length,
      published: items.filter(i => i.status === 'published').length,
      drafts: items.filter(i => i.status === 'draft' || i.status === 'ai_generated').length,
      inReview: items.filter(i => i.status === 'in_review').length,
      factCheckPending: items.filter(i => i.factCheckStatus === 'needs_review').length,
      approved: items.filter(i => i.status === 'approved').length,
      scheduled: items.filter(i => i.status === 'scheduled').length,
      premium: items.filter(i => i.isPremium).length,
      free: items.filter(i => !i.isPremium).length,
      archived: items.filter(i => i.status === 'archived').length,
      averageQuality: Math.round(items.reduce((acc, i) => acc + (i.qualityScore || 0), 0) / (items.length || 1)),
      recentItems: items.slice(0, 5)
    };
  }
}
