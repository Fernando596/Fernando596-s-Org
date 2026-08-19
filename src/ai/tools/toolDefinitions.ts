// /src/ai/tools/toolDefinitions.ts
// Tool and function calling definitions for the Gemini AI Model

export const AI_TOOL_DEFINITIONS = [
  {
    name: 'searchBible',
    description: 'Busca passagens e versículos no texto bíblico canônico autorizado por palavras-chave ou referência.',
    parameters: {
      type: 'OBJECT',
      properties: {
        query: { type: 'STRING', description: 'Termo de busca textual ou tema' },
        book: { type: 'STRING', description: 'Nome do livro bíblico (opcional)' },
        chapter: { type: 'INTEGER', description: 'Número do capítulo (opcional)' }
      },
      required: ['query']
    }
  },
  {
    name: 'getCharacter',
    description: 'Recupera dados biográficos, linhagem, eventos e referências bíblicas de um personagem.',
    parameters: {
      type: 'OBJECT',
      properties: {
        name: { type: 'STRING', description: 'Nome do personagem bíblico (ex: Moisés, Davi, Paulo)' }
      },
      required: ['name']
    }
  },
  {
    name: 'getPlace',
    description: 'Recupera informações geográficas, arqueológicas e históricas sobre uma localidade bíblica.',
    parameters: {
      type: 'OBJECT',
      properties: {
        name: { type: 'STRING', description: 'Nome do local (ex: Jerusalém, Cafarnaum, Babilônia)' }
      },
      required: ['name']
    }
  },
  {
    name: 'searchKnowledge',
    description: 'Consulta a base de conhecimento interno (lexicons Strong, dados arqueológicos, contexto judaico do Segundo Templo).',
    parameters: {
      type: 'OBJECT',
      properties: {
        query: { type: 'STRING', description: 'Consulta semântica' },
        category: { type: 'STRING', description: 'Categoria opcional (lexicon, history, jewish_context, archaeology)' }
      },
      required: ['query']
    }
  },
  {
    name: 'getCrossReferences',
    description: 'Recupera referências bíblicas cruzadas conectadas tematicamente ou profeticamente a uma passagem.',
    parameters: {
      type: 'OBJECT',
      properties: {
        reference: { type: 'STRING', description: 'Referência bíblica (ex: João 3:16, Isaías 53)' }
      },
      required: ['reference']
    }
  }
];
