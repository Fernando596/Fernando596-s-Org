// /src/ai/validators/referenceValidator.ts
// ReferenceValidator: Validates that biblical references, chapters, and verses exist in the canonical 66 books

export interface ValidationResult {
  isValid: boolean;
  normalizedBook?: string;
  maxChapter?: number;
  reason?: string;
}

// Canonical chapter counts for the 66 books of the Bible
export const BIBLE_CHAPTER_COUNT: Record<string, number> = {
  'Gênesis': 50, 'Êxodo': 40, 'Levítico': 27, 'Números': 36, 'Deuteronômio': 34,
  'Josué': 24, 'Juízes': 21, 'Rute': 4, '1 Samuel': 31, '2 Samuel': 24,
  '1 Reis': 22, '2 Reis': 25, '1 Crônicas': 29, '2 Crônicas': 36,
  'Esdras': 10, 'Neemias': 13, 'Ester': 10, 'Jó': 42, 'Salmos': 150,
  'Provérbios': 31, 'Eclesiastes': 12, 'Cantares': 8, 'Isaías': 66,
  'Jeremias': 52, 'Lamentações': 5, 'Ezequiel': 48, 'Daniel': 12,
  'Oséias': 14, 'Joel': 3, 'Amós': 9, 'Obadias': 1, 'Jonas': 4,
  'Miquéias': 7, 'Naum': 3, 'Habacuque': 3, 'Sofonias': 3, 'Ageu': 2,
  'Zacarias': 14, 'Malaquias': 4, 'Mateus': 28, 'Marcos': 16, 'Lucas': 24,
  'João': 21, 'Atos': 28, 'Romanos': 16, '1 Coríntios': 16, '2 Coríntios': 13,
  'Gálatas': 6, 'Efésios': 6, 'Filipenses': 4, 'Colossenses': 4,
  '1 Tessalonicenses': 5, '2 Tessalonicenses': 3, '1 Timóteo': 6, '2 Timóteo': 4,
  'Tito': 3, 'Filemom': 1, 'Hebreus': 13, 'Tiago': 5, '1 Pedro': 5,
  '2 Pedro': 3, '1 João': 5, '2 João': 1, '3 João': 1, 'Judas': 1, 'Apocalipse': 22
};

export class ReferenceValidator {
  /**
   * Validates whether a biblical book and chapter exist in the standard canon
   */
  public static validate(book: string, chapter: number): ValidationResult {
    const trimmed = book.trim();
    const matchedBook = Object.keys(BIBLE_CHAPTER_COUNT).find(
      (b) => b.toLowerCase() === trimmed.toLowerCase()
    );

    if (!matchedBook) {
      return {
        isValid: false,
        reason: `O livro "${book}" não faz parte do cânon bíblico padrão.`
      };
    }

    const maxChapters = BIBLE_CHAPTER_COUNT[matchedBook];
    if (chapter < 1 || chapter > maxChapters) {
      return {
        isValid: false,
        normalizedBook: matchedBook,
        maxChapter: maxChapters,
        reason: `O livro de ${matchedBook} possui apenas ${maxChapters} capítulos (capítulo ${chapter} inválido).`
      };
    }

    return {
      isValid: true,
      normalizedBook: matchedBook,
      maxChapter: maxChapters
    };
  }

  /**
   * Filters out any hallucinated biblical references from an array
   */
  public static filterValidReferences<T extends { book: string; chapter: number }>(references: T[]): T[] {
    if (!Array.isArray(references)) return [];
    return references.filter((ref) => {
      const res = this.validate(ref.book, ref.chapter);
      return res.isValid;
    });
  }
}
