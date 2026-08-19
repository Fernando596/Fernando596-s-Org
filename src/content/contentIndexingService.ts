import { ContentItem } from '../types/content';
import { EmbeddingService } from '../knowledge/embeddingService';
import { KnowledgeChunkItem } from '../knowledge/types';

export class ContentIndexingService {
  private static indexedChunks: Map<string, KnowledgeChunkItem[]> = new Map();

  /**
   * Divide o conteúdo em blocos semânticos e indexa no RAG
   */
  static indexContent(item: ContentItem): { chunksCreated: number; status: string } {
    if (item.status !== 'published') {
      return { chunksCreated: 0, status: 'skipped_not_published' };
    }

    // Dividir o conteúdo por títulos e seções (H1, H2, H3)
    const sections = item.content.split(/(?=\n##?\s+)/g).filter(s => s.trim().length > 0);
    const chunks: KnowledgeChunkItem[] = [];

    sections.forEach((section, index) => {
      const lines = section.trim().split('\n');
      const sectionTitle = lines[0].replace(/^#+\s*/, '') || `${item.title} (Parte ${index + 1})`;
      const sectionBody = lines.slice(1).join('\n').trim() || section.trim();

      const chunkId = `cms-chunk-${item.id}-${index + 1}`;
      const embedding = EmbeddingService.reindexChunk(sectionTitle, sectionBody, item.summary || '');

      const chunk: KnowledgeChunkItem = {
        id: chunkId,
        source_id: 'src-cms-editorial',
        entity_type: 'theological_concept',
        entity_id: item.id,
        title: `${item.title} — ${sectionTitle}`,
        content: sectionBody,
        summary: item.summary || sectionBody.substring(0, 150),
        metadata: {
          source_type: 'internal_editorial',
          source_tier: item.isPremium ? 4 : 3,
          confidence: item.factCheckStatus === 'verified' ? 'high' : 'medium',
          book: item.bibleReferences?.[0]?.bookName,
          chapter: item.bibleReferences?.[0]?.chapterStart,
          topics: item.tags || [],
          language: 'pt-BR'
        },
        embedding,
        source_tier: (item.isPremium ? 4 : 3) as any,
        confidence_level: (item.factCheckStatus === 'verified' ? 'high' : 'medium') as any,
        interpretive_status: 'consensus',
        status: 'published'
      };

      chunks.push(chunk);
    });

    this.indexedChunks.set(item.id, chunks);

    return {
      chunksCreated: chunks.length,
      status: 'indexed_successfully'
    };
  }

  /**
   * Remove chunks do RAG quando o conteúdo é despublicado ou arquivado
   */
  static removeFromIndex(contentId: string): boolean {
    return this.indexedChunks.delete(contentId);
  }

  /**
   * Recupera todos os chunks indexados pelo CMS
   */
  static getAllIndexedChunks(): KnowledgeChunkItem[] {
    const all: KnowledgeChunkItem[] = [];
    this.indexedChunks.forEach(chunks => all.push(...chunks));
    return all;
  }
}
