// /src/knowledge/embeddingService.ts
// Embedding Generation, Semantic Cosine Similarity, and Re-Indexing Service

export class EmbeddingService {
  /**
   * Computes cosine similarity between two numerical embeddings
   */
  public static cosineSimilarity(vecA: number[], vecB: number[]): number {
    if (!vecA || !vecB || vecA.length !== vecB.length || vecA.length === 0) return 0;
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  /**
   * Generates a 64-dimensional pseudo-semantic vector representation
   */
  public static generateEmbedding(text: string, dimensions: number = 64): number[] {
    const vector = new Array(dimensions).fill(0);
    const clean = text.toLowerCase().replace(/[^\w\s]/g, '');
    const tokens = clean.split(/\s+/);

    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      if (!token) continue;
      let hash = 0;
      for (let c = 0; c < token.length; c++) {
        hash = (hash << 5) - hash + token.charCodeAt(c);
        hash |= 0;
      }
      const idx = Math.abs(hash) % dimensions;
      vector[idx] += 1.0 / (i + 1);
    }

    const norm = Math.sqrt(vector.reduce((sum, v) => sum + v * v, 0));
    return norm > 0 ? vector.map((v) => v / norm) : vector;
  }

  /**
   * Re-indexes a knowledge chunk embedding
   */
  public static reindexChunk(title: string, content: string, summary: string): number[] {
    const combined = `${title} ${summary} ${content}`;
    return this.generateEmbedding(combined);
  }
}
