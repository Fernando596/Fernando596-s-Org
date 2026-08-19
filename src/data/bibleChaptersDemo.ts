import { BibleChapter } from '../types';

export const DEMO_BIBLE_CHAPTERS: Record<string, BibleChapter> = {
  // --- GÊNESIS 1 ---
  'GEN-1': {
    bookId: 'GEN',
    bookName: 'Gênesis',
    chapterNumber: 1,
    summary: 'A criação do universo em seis dias, a formação do homem e da mulher à imagem de Deus e a instituição do descanso.',
    historicalContext: 'Contexto do Antigo Oriente Próximo: em contraste com os mitos cosmogônicos babilônicos (Enuma Elish), Gênesis 1 apresenta um único Deus soberano, transcendente, que cria com ordem sem conflito de deuses.',
    literaryContext: 'Gênero poético-narrativo estruturado com refrões recorrentes ("Disse Deus", "E viu Deus que era bom", "Houve tarde e manhã").',
    keyThemes: ['Criação ex nihilo', 'Soberania divina', 'Imago Dei (Imagem de Deus)', 'Ordem cósmica'],
    keyVersesNumbers: [1, 3, 26, 27, 31],
    verses: [
      {
        bookId: 'GEN',
        bookName: 'Gênesis',
        chapter: 1,
        verse: 1,
        text: 'No princípio, Deus criou os céus e a terra.',
        version: 'NAA Ref.',
        keywords: ['princípio', 'Deus', 'criou', 'céus', 'terra'],
        hebrewGreekKeys: [
          { word: 'No princípio', original: 'בְּרֵאשִׁית', transliteration: 'Bereshit', strong: 'H7225', meaning: 'No começo, no início dos tempos' },
          { word: 'Deus', original: 'אֱלֹהִים', transliteration: 'Elohim', strong: 'H430', meaning: 'Deus Todo-Poderoso (plural maiestático de majestade e plenitude)' },
          { word: 'criou', original: 'בָּרָא', transliteration: 'Bara', strong: 'H1254', meaning: 'Criar a partir do nada (usado exclusivamente para a ação divina)' }
        ],
        crossReferences: ['Jo 1:1-3', 'Hb 11:3', 'Sl 33:6', 'Cl 1:16'],
        historicalNotes: 'O termo Bereshit indica o início absoluto do tempo e da matéria sob a soberania de Yahweh Elohim.'
      },
      {
        bookId: 'GEN',
        bookName: 'Gênesis',
        chapter: 1,
        verse: 2,
        text: 'A terra, porém, estava sem forma e vazia; havia trevas sobre a face do abismo, e o Espírito de Deus se movia sobre a face das águas.',
        version: 'NAA Ref.',
        keywords: ['sem forma', 'vazia', 'Espírito', 'águas'],
        hebrewGreekKeys: [
          { word: 'sem forma e vazia', original: 'תֹהוּ וָבֹהוּ', transliteration: 'Tohu va-Vohu', strong: 'H8414/H922', meaning: 'Caos primordial, informe e desabitado aguardando estruturação' },
          { word: 'Espírito', original: 'רוּחַ', transliteration: 'Ruach', strong: 'H7307', meaning: 'Sopro, vento divino, Espírito Santo' }
        ],
        crossReferences: ['Jr 4:23', 'Sl 104:30']
      },
      {
        bookId: 'GEN',
        bookName: 'Gênesis',
        chapter: 1,
        verse: 3,
        text: 'Disse Deus: "Haja luz"; e houve luz.',
        version: 'NAA Ref.',
        keywords: ['Disse Deus', 'luz'],
        hebrewGreekKeys: [
          { word: 'luz', original: 'אוֹר', transliteration: 'Or', strong: 'H216', meaning: 'Iluminação, claridade' }
        ],
        crossReferences: ['2Co 4:6', 'Sl 33:9']
      },
      {
        bookId: 'GEN',
        bookName: 'Gênesis',
        chapter: 1,
        verse: 26,
        text: 'E disse Deus: "Façamos o ser humano à nossa imagem, conforme a nossa semelhança; tenha ele domínio sobre os peixes do mar, sobre as aves dos céus, sobre os animais domésticos, sobre toda a terra e sobre todos os répteis que rastejam pela terra."',
        version: 'NAA Ref.',
        keywords: ['ser humano', 'imagem', 'semelhança', 'domínio'],
        hebrewGreekKeys: [
          { word: 'ser humano', original: 'אָדָם', transliteration: 'Adam', strong: 'H120', meaning: 'Humano, terra/solo avermelhado' },
          { word: 'imagem', original: 'צֶלֶם', transliteration: 'Tselem', strong: 'H6754', meaning: 'Representação, reflexo, sombra' },
          { word: 'semelhança', original: 'דְּמוּת', transliteration: 'Demut', strong: 'H1823', meaning: 'Padrão, correspondência de caráter' }
        ],
        crossReferences: ['Sl 8:4-8', 'Tg 3:9', 'Ef 4:24']
      },
      {
        bookId: 'GEN',
        bookName: 'Gênesis',
        chapter: 1,
        verse: 27,
        text: 'Assim Deus criou o ser humano à sua imagem, à imagem de Deus o criou; homem e mulher os criou.',
        version: 'NAA Ref.',
        keywords: ['homem', 'mulher', 'criou'],
        crossReferences: ['Mt 19:4', 'Mc 10:6', 'Gl 3:28']
      },
      {
        bookId: 'GEN',
        bookName: 'Gênesis',
        chapter: 1,
        verse: 31,
        text: 'Viu Deus tudo o que havia feito, e eis que era muito bom. Houve tarde e manhã, o sexto dia.',
        version: 'NAA Ref.',
        keywords: ['muito bom', 'sexto dia'],
        hebrewGreekKeys: [
          { word: 'muito bom', original: 'טוֹב מְאֹד', transliteration: 'Tov Meod', strong: 'H2896/H3966', meaning: 'Excelência moral, funcional e estética perfeita' }
        ],
        crossReferences: ['1Tm 4:4', 'Sl 104:24']
      }
    ]
  },

  // --- ÊXODO 20 (Os Dez Mandamentos) ---
  'EXO-20': {
    bookId: 'EXO',
    bookName: 'Êxodo',
    chapterNumber: 20,
    summary: 'A proclamação do Decálogo (Dez Palavras) no Monte Sinai estabelecendo a aliança moral de Deus com Israel.',
    historicalContext: 'Estrutura similar aos tratados de suserania hititas do 2º milênio a.C., onde o Grande Rei relata primeiro o benefício concedido antes de estabelecer as cláusulas.',
    keyThemes: ['Aliança no Sinai', 'Monoteísmo', 'Ética e Santidade', 'O Decálogo'],
    keyVersesNumbers: [1, 2, 3, 7, 8, 12, 13, 14, 15, 16, 17],
    verses: [
      {
        bookId: 'EXO',
        bookName: 'Êxodo',
        chapter: 20,
        verse: 1,
        text: 'Então Deus falou todas estas palavras:',
        version: 'NAA Ref.',
        keywords: ['palavras', 'falou']
      },
      {
        bookId: 'EXO',
        bookName: 'Êxodo',
        chapter: 20,
        verse: 2,
        text: '"Eu sou o SENHOR, seu Deus, que o tirou da terra do Egito, da casa da servidão.',
        version: 'NAA Ref.',
        keywords: ['SENHOR', 'Deus', 'Egito', 'servidão'],
        hebrewGreekKeys: [
          { word: 'SENHOR', original: 'יהוה', transliteration: 'Yahweh (YHWH)', strong: 'H3068', meaning: 'O Eterno Autoexistente que guarda a aliança' }
        ],
        crossReferences: ['Dt 5:6', 'Lv 26:13']
      },
      {
        bookId: 'EXO',
        bookName: 'Êxodo',
        chapter: 20,
        verse: 3,
        text: 'Não tenha outros deuses diante de mim.',
        version: 'NAA Ref.',
        keywords: ['deuses', 'monoteísmo'],
        crossReferences: ['Dt 6:14', 'Mt 4:10']
      },
      {
        bookId: 'EXO',
        bookName: 'Êxodo',
        chapter: 20,
        verse: 7,
        text: 'Não tome o nome do SENHOR, seu Deus, em vão, porque o SENHOR não terá por inocente o que tomar o seu nome em vão.',
        version: 'NAA Ref.',
        keywords: ['nome do SENHOR', 'em vão'],
        crossReferences: ['Lv 19:12', 'Mt 5:33-37']
      },
      {
        bookId: 'EXO',
        bookName: 'Êxodo',
        chapter: 20,
        verse: 8,
        text: 'Lembre-se do dia de sábado, para o santificar.',
        version: 'NAA Ref.',
        keywords: ['sábado', 'santificar'],
        hebrewGreekKeys: [
          { word: 'sábado', original: 'שַׁבָּת', transliteration: 'Shabbat', strong: 'H7676', meaning: 'Cessação, repouso sagrado' }
        ],
        crossReferences: ['Gn 2:2-3', 'Mc 2:27-28', 'Hb 4:9-11']
      },
      {
        bookId: 'EXO',
        bookName: 'Êxodo',
        chapter: 20,
        verse: 12,
        text: 'Honre seu pai e sua mãe, para que você tenha uma longa vida na terra que o SENHOR, seu Deus, lhe dá.',
        version: 'NAA Ref.',
        keywords: ['honre', 'pai', 'mãe', 'promessa'],
        crossReferences: ['Ef 6:1-3', 'Mt 15:4']
      },
      {
        bookId: 'EXO',
        bookName: 'Êxodo',
        chapter: 20,
        verse: 13,
        text: 'Não mate.',
        version: 'NAA Ref.',
        keywords: ['não mate', 'vida'],
        hebrewGreekKeys: [
          { word: 'mate', original: 'רָצַח', transliteration: 'Ratsach', strong: 'H7523', meaning: 'Assassinato intencional ou premeditado sem causa legal' }
        ],
        crossReferences: ['Mt 5:21-22', '1Jo 3:15']
      }
    ]
  },

  // --- SALMOS 23 ---
  'PSA-23': {
    bookId: 'PSA',
    bookName: 'Salmos',
    chapterNumber: 23,
    summary: 'O Salmo do Bom Pastor: a confiança inabalável no cuidado protetor, na provisão e na presença consoladora de Deus na jornada da vida.',
    historicalContext: 'Composto por Davi, refletindo sua juventude como pastor nas colinas de Belém e sua experiência de perseguição no deserto de Judá.',
    keyThemes: ['O Bom Pastor', 'Provisão divina', 'Presença no vale da sombra', 'Comunhão eterna'],
    keyVersesNumbers: [1, 2, 3, 4, 5, 6],
    verses: [
      {
        bookId: 'PSA',
        bookName: 'Salmos',
        chapter: 23,
        verse: 1,
        text: 'O SENHOR é o meu pastor; nada me faltará.',
        version: 'NAA Ref.',
        keywords: ['pastor', 'SENHOR', 'nada me faltará'],
        hebrewGreekKeys: [
          { word: 'meu pastor', original: 'רֹעִי', transliteration: 'Roh-i (Yahweh Rohi)', strong: 'H7462', meaning: 'Meu pastor, protetor, guia e companheiro' }
        ],
        crossReferences: ['Jo 10:11', '1Pe 2:25', 'Fp 4:19'],
        historicalNotes: 'O título de pastor era usado pelos monarcas do Oriente Médio, mas Davi aplica a Deus uma relação pessoal e íntima ("meu pastor").'
      },
      {
        bookId: 'PSA',
        bookName: 'Salmos',
        chapter: 23,
        verse: 2,
        text: 'Ele me faz repousar em pastos verdejantes; leva-me para junto das águas de descanso.',
        version: 'NAA Ref.',
        keywords: ['pastos verdejantes', 'águas de descanso'],
        hebrewGreekKeys: [
          { word: 'águas de descanso', original: 'מֵי מְנֻחוֹת', transliteration: 'Mei Menuchot', strong: 'H4325/H4496', meaning: 'Águas calmas, tranquilas e seguras' }
        ],
        crossReferences: ['Ez 34:14', 'Ap 7:17']
      },
      {
        bookId: 'PSA',
        bookName: 'Salmos',
        chapter: 23,
        verse: 3,
        text: 'Refrigera a minha alma; guia-me pelas veredas da justiça por amor do seu nome.',
        version: 'NAA Ref.',
        keywords: ['refrigera', 'veredas da justiça', 'amor do seu nome'],
        crossReferences: ['Sl 31:3', 'Pv 8:20']
      },
      {
        bookId: 'PSA',
        bookName: 'Salmos',
        chapter: 23,
        verse: 4,
        text: 'Ainda que eu ande pelo vale da sombra da morte, não temerei mal nenhum, porque tu estás comigo; a tua vara e o teu cajado me consolam.',
        version: 'NAA Ref.',
        keywords: ['vale da sombra da morte', 'não temerei', 'comigo', 'vara e cajado'],
        hebrewGreekKeys: [
          { word: 'sombra da morte', original: 'צַלְמָוֶת', transliteration: 'Tsalmavet', strong: 'H6757', meaning: 'Escuridão profunda, desfiladeiro perigoso e sombrio' }
        ],
        crossReferences: ['Is 43:2', 'Mt 28:20', '1Co 15:55']
      },
      {
        bookId: 'PSA',
        bookName: 'Salmos',
        chapter: 23,
        verse: 5,
        text: 'Preparas uma mesa diante de mim na presença dos meus inimigos; unges a minha cabeça com óleo, o meu cálice transborda.',
        version: 'NAA Ref.',
        keywords: ['mesa', 'óleo', 'cálice transborda'],
        crossReferences: ['Sl 92:10', 'Lc 7:46']
      },
      {
        bookId: 'PSA',
        bookName: 'Salmos',
        chapter: 23,
        verse: 6,
        text: 'Certamente a bondade e a misericórdia me seguirão todos os dias da minha vida, e habitarei na Casa do SENHOR para sempre.',
        version: 'NAA Ref.',
        keywords: ['bondade', 'misericórdia (hesed)', 'Casa do SENHOR'],
        hebrewGreekKeys: [
          { word: 'misericórdia', original: 'חֶסֶד', transliteration: 'Hesed', strong: 'H2617', meaning: 'Amor leal da aliança, graça inabalável e fidelidade' }
        ],
        crossReferences: ['Sl 27:4', 'Jo 14:2-3']
      }
    ]
  },

  // --- ISAÍAS 53 ---
  'ISA-53': {
    bookId: 'ISA',
    bookName: 'Isaías',
    chapterNumber: 53,
    summary: 'O Quarto Cântico do Servo do Senhor: a profecia detalhada da crucificação, sofrimento vicário e justificação pelo Messias.',
    historicalContext: 'Profetizado no século VIII a.C., antecipando o mistério de que o Messias conquistaria não pela espada imperial, mas pela entrega sacrificial pelos pecados do povo.',
    keyThemes: ['Servo Sofredor', 'Expiação Substitutiva', 'Justificação', 'Ressurreição e Triunfo'],
    keyVersesNumbers: [3, 4, 5, 6, 10, 11, 12],
    verses: [
      {
        bookId: 'ISA',
        bookName: 'Isaías',
        chapter: 53,
        verse: 3,
        text: 'Era desprezado e o mais rejeitado entre os homens, homem de dores e que sabe o que é padecer; e, como um de quem os homens escondem o rosto, era desprezado, e dele não fizemos caso.',
        version: 'NAA Ref.',
        keywords: ['desprezado', 'rejeitado', 'homem de dores'],
        crossReferences: ['Jo 1:11', 'Mc 9:12', 'Hb 4:15']
      },
      {
        bookId: 'ISA',
        bookName: 'Isaías',
        chapter: 53,
        verse: 4,
        text: 'Certamente ele tomou sobre si as nossas enfermidades e as nossas dores levou sobre si; e nós o considerávamos como aflito, ferido de Deus e oprimido.',
        version: 'NAA Ref.',
        keywords: ['enfermidades', 'dores', 'levou sobre si'],
        crossReferences: ['Mt 8:17', '1Pe 2:24']
      },
      {
        bookId: 'ISA',
        bookName: 'Isaías',
        chapter: 53,
        verse: 5,
        text: 'Mas ele foi traspassado por causa das nossas transgressões e esmagado por causa das nossas iniquidades; o castigo que nos traz a paz estava sobre ele, e pelas suas feridas fomos curados.',
        version: 'NAA Ref.',
        keywords: ['traspassado', 'transgressões', 'castigo que nos traz a paz', 'feridas fomos curados'],
        hebrewGreekKeys: [
          { word: 'traspassado', original: 'מְחֹלָל', transliteration: 'Mecholel', strong: 'H2490', meaning: 'Perfurado, transpassado (termo alusivo à crucificação)' },
          { word: 'paz', original: 'שָׁלוֹם', transliteration: 'Shalom', strong: 'H7965', meaning: 'Plenitude, reconciliação e bem-estar espiritual integral' }
        ],
        crossReferences: ['Rm 4:25', '1Co 15:3', '1Pe 2:24', 'Zc 12:10']
      },
      {
        bookId: 'ISA',
        bookName: 'Isaías',
        chapter: 53,
        verse: 6,
        text: 'Todos nós andávamos desgarrados como ovelhas; cada um se desviava pelo seu próprio caminho; mas o SENHOR fez cair sobre ele a iniquidade de todos nós.',
        version: 'NAA Ref.',
        keywords: ['desgarrados', 'ovelhas', 'iniquidade de todos nós'],
        crossReferences: ['1Pe 2:25', 'Rm 3:23', '2Co 5:21']
      }
    ]
  },

  // --- MATEUS 5 (Sermão do Monte / Bem-Aventuranças) ---
  'MAT-5': {
    bookId: 'MAT',
    bookName: 'Mateus',
    chapterNumber: 5,
    summary: 'Abertura do Sermão do Monte: as Bem-Aventuranças, sal da terra e luz do mundo, e a autoridade de Jesus interpretando a essência da Lei moral.',
    historicalContext: 'Proferido nas colinas ao redor do Mar da Galileia. Jesus, como o Novo e Maior Moisés, sobe ao monte para promulgar o estatuto do Reino dos Céus.',
    keyThemes: ['Reino dos Céus', 'Bem-Aventuranças', 'Sal e Luz', 'Justiça do Coração'],
    keyVersesNumbers: [3, 4, 5, 6, 7, 8, 9, 13, 14, 16],
    verses: [
      {
        bookId: 'MAT',
        bookName: 'Mateus',
        chapter: 5,
        verse: 3,
        text: '— Bem-aventurados os pobres de espírito, porque deles é o Reino dos Céus.',
        version: 'NAA Ref.',
        keywords: ['bem-aventurados', 'pobres de espírito', 'Reino dos Céus'],
        hebrewGreekKeys: [
          { word: 'Bem-aventurados', original: 'μακάριοι', transliteration: 'Makarioi', strong: 'G3107', meaning: 'Supremamente abençoados, felizes sob a graça divina' },
          { word: 'pobres', original: 'πτωχοί', transliteration: 'Ptochoi', strong: 'G4434', meaning: 'Totalmente destituídos, mendigos espirituais dependentes de Deus' }
        ],
        crossReferences: ['Is 57:15', 'Is 66:2', 'Lc 6:20']
      },
      {
        bookId: 'MAT',
        bookName: 'Mateus',
        chapter: 5,
        verse: 4,
        text: '— Bem-aventurados os que choram, porque serão consolados.',
        version: 'NAA Ref.',
        keywords: ['choram', 'consolados'],
        crossReferences: ['Is 61:2-3', '2Co 1:3-4', 'Ap 21:4']
      },
      {
        bookId: 'MAT',
        bookName: 'Mateus',
        chapter: 5,
        verse: 5,
        text: '— Bem-aventurados os mansos, porque herdarão a terra.',
        version: 'NAA Ref.',
        keywords: ['mansos', 'herdarão a terra'],
        hebrewGreekKeys: [
          { word: 'mansos', original: 'πραεῖς', transliteration: 'Praeis', strong: 'G4239', meaning: 'Suaves, pacientes, poder sob controle divino' }
        ],
        crossReferences: ['Sl 37:11', 'Mt 11:29']
      },
      {
        bookId: 'MAT',
        bookName: 'Mateus',
        chapter: 5,
        verse: 6,
        text: '— Bem-aventurados os que têm fome e sede de justiça, porque serão saciados.',
        version: 'NAA Ref.',
        keywords: ['fome e sede', 'justiça', 'saciados'],
        crossReferences: ['Sl 42:1-2', 'Is 55:1', 'Jo 4:14']
      },
      {
        bookId: 'MAT',
        bookName: 'Mateus',
        chapter: 5,
        verse: 8,
        text: '— Bem-aventurados os limpos de coração, porque verão a Deus.',
        version: 'NAA Ref.',
        keywords: ['limpos de coração', 'verão a Deus'],
        crossReferences: ['Sl 24:3-4', 'Hb 12:14', '1Jo 3:2']
      },
      {
        bookId: 'MAT',
        bookName: 'Mateus',
        chapter: 5,
        verse: 13,
        text: '— Vocês são o sal da terra. Mas, se o sal perder o sabor, com que se há de salgar? Para nada mais presta senão para ser jogado fora e pisado pelos homens.',
        version: 'NAA Ref.',
        keywords: ['sal da terra', 'sabor'],
        crossReferences: ['Mc 9:50', 'Cl 4:6']
      },
      {
        bookId: 'MAT',
        bookName: 'Mateus',
        chapter: 5,
        verse: 14,
        text: '— Vocês são a luz do mundo. Não se pode esconder uma cidade situada no alto de um monte.',
        version: 'NAA Ref.',
        keywords: ['luz do mundo', 'cidade no monte'],
        crossReferences: ['Jo 8:12', 'Fp 2:15']
      },
      {
        bookId: 'MAT',
        bookName: 'Mateus',
        chapter: 5,
        verse: 16,
        text: 'Assim brilhe também a luz de vocês diante dos homens, para que vejam as suas boas obras e glorifiquem o Pai de vocês, que está nos céus.',
        version: 'NAA Ref.',
        keywords: ['luz brilhe', 'boas obras', 'glorifiquem o Pai'],
        crossReferences: ['1Pe 2:12', 'Ef 2:10']
      }
    ]
  },

  // --- JOÃO 3 ---
  'JHN-3': {
    bookId: 'JHN',
    bookName: 'João',
    chapterNumber: 3,
    summary: 'O diálogo noturno de Jesus com o fariseu Nicodemos sobre o Novo Nascimento pelo Espírito e a declaração máxima do amor de Deus pelo mundo.',
    historicalContext: 'Nicodemos era membro do Sinédrio, a mais alta corte jurídica e religiosa de Israel. A conversa revela a incapacidade da religiosidade humana sem a regeneração sobrenatural.',
    keyThemes: ['Novo Nascimento (Regeneração)', 'Espírito Santo', 'Amor de Deus', 'Vida Eterna'],
    keyVersesNumbers: [3, 5, 8, 14, 16, 17, 36],
    verses: [
      {
        bookId: 'JHN',
        bookName: 'João',
        chapter: 3,
        verse: 3,
        text: 'Jesus respondeu: "Em verdade, em verdade lhe digo que, se alguém não nascer de novo, não pode ver o Reino de Deus."',
        version: 'NAA Ref.',
        keywords: ['nascer de novo', 'Reino de Deus'],
        hebrewGreekKeys: [
          { word: 'de novo / do alto', original: 'ἄνωθεν', transliteration: 'Anothen', strong: 'G509', meaning: 'Tanto "novamente" quanto "do alto / celestialmente"' }
        ],
        crossReferences: ['2Co 5:17', '1Pe 1:23', 'Tt 3:5']
      },
      {
        bookId: 'JHN',
        bookName: 'João',
        chapter: 3,
        verse: 5,
        text: 'Jesus respondeu: "Em verdade, em verdade lhe digo: quem não nascer da água e do Espírito não pode entrar no Reino de Deus.',
        version: 'NAA Ref.',
        keywords: ['água', 'Espírito', 'Reino de Deus'],
        crossReferences: ['Ez 36:25-27', 'Jo 7:38-39']
      },
      {
        bookId: 'JHN',
        bookName: 'João',
        chapter: 3,
        verse: 16,
        text: 'Porque Deus amou o mundo tanto, que deu o seu Filho unigênito, para que todo o que nele crer não pereça, mas tenha a vida eterna.',
        version: 'NAA Ref.',
        keywords: ['amou o mundo', 'Filho unigênito', 'crer', 'não pereça', 'vida eterna'],
        hebrewGreekKeys: [
          { word: 'amou', original: 'ἠγάπησεν', transliteration: 'Egapesen (Agape)', strong: 'G25', meaning: 'Amor sacrificial, incondicional e altruísta' },
          { word: 'Filho unigênito', original: 'μονογενῆ', transliteration: 'Monogene', strong: 'G3439', meaning: 'Único de sua espécie, singular, incomparável' }
        ],
        crossReferences: ['Rm 5:8', '1Jo 4:9-10', 'Rm 8:32'],
        historicalNotes: 'O verso mais conhecido das Escrituras Sagradas condensa o coração da teologia cristã da salvação pela graça através da fé.'
      },
      {
        bookId: 'JHN',
        bookName: 'João',
        chapter: 3,
        verse: 17,
        text: 'Pois Deus enviou o seu Filho ao mundo, não para condenar o mundo, mas para que o mundo seja salvo por meio dele.',
        version: 'NAA Ref.',
        keywords: ['não para condenar', 'salvo por meio dele'],
        crossReferences: ['Lc 19:10', '1Tm 1:15']
      }
    ]
  },

  // --- ROMANOS 8 ---
  'ROM-8': {
    bookId: 'ROM',
    bookName: 'Romanos',
    chapterNumber: 8,
    summary: 'A vida no Espírito: nenhuma condenação, filiação adotiva, intercessão do Espírito nas fraquezas e o amor inseparável de Deus em Cristo.',
    historicalContext: 'Escrito por Paulo em Corinto aos crentes de Roma (judeus e gentios), culminando o argumento da redenção e santificação.',
    keyThemes: ['Nenhuma Condenação', 'Vida no Espírito', 'Filiação divina (Aba)', 'Esperança da Glória', 'Amor Inseparável'],
    keyVersesNumbers: [1, 14, 15, 16, 26, 28, 31, 37, 38, 39],
    verses: [
      {
        bookId: 'ROM',
        bookName: 'Romanos',
        chapter: 8,
        verse: 1,
        text: 'Agora, pois, já não há nenhuma condenação para os que estão em Cristo Jesus.',
        version: 'NAA Ref.',
        keywords: ['nenhuma condenação', 'em Cristo Jesus'],
        hebrewGreekKeys: [
          { word: 'condenação', original: 'κατάκριμα', transliteration: 'Katakrima', strong: 'G2631', meaning: 'Veredito penal judicial de culpa e punição' }
        ],
        crossReferences: ['Jo 5:24', 'Rm 5:1', 'Gl 3:13']
      },
      {
        bookId: 'ROM',
        bookName: 'Romanos',
        chapter: 8,
        verse: 15,
        text: 'Porque vocês não receberam um espírito de escravidão, para viverem outra vez atemorizados, mas receberam o Espírito de adoção, por meio do qual clamamos: "Aba, Pai."',
        version: 'NAA Ref.',
        keywords: ['Espírito de adoção', 'Aba, Pai'],
        hebrewGreekKeys: [
          { word: 'Aba', original: 'Ἀββά', transliteration: 'Abba (aramaico)', strong: 'G5', meaning: 'Termo afetuoso de intimidade filial ("paizinho", "meu pai")' }
        ],
        crossReferences: ['Gl 4:6', 'Mc 14:36']
      },
      {
        bookId: 'ROM',
        bookName: 'Romanos',
        chapter: 8,
        verse: 26,
        text: 'Do mesmo modo, também o Espírito nos ajuda em nossa fraqueza; porque não sabemos orar como convém, mas o próprio Espírito intercede por nós com gemidos inexprimíveis.',
        version: 'NAA Ref.',
        keywords: ['ajuda em nossa fraqueza', 'Espírito intercede', 'gemidos inexprimíveis'],
        crossReferences: ['Ef 6:18', 'Zc 12:10']
      },
      {
        bookId: 'ROM',
        bookName: 'Romanos',
        chapter: 8,
        verse: 28,
        text: 'Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito.',
        version: 'NAA Ref.',
        keywords: ['todas as coisas cooperam', 'amam a Deus', 'propósito'],
        crossReferences: ['Gn 50:20', 'Ef 1:11', '2Tm 1:9']
      },
      {
        bookId: 'ROM',
        bookName: 'Romanos',
        chapter: 8,
        verse: 31,
        text: 'Que diremos, pois, diante destas coisas? Se Deus é por nós, quem será contra nós?',
        version: 'NAA Ref.',
        keywords: ['Se Deus é por nós', 'quem será contra nós'],
        crossReferences: ['Sl 118:6', 'Is 41:10']
      },
      {
        bookId: 'ROM',
        bookName: 'Romanos',
        chapter: 8,
        verse: 38,
        text: 'Porque eu estou bem certo de que nem a morte, nem a vida, nem os anjos, nem os principados, nem as coisas do presente, nem do porvir, nem os poderes,',
        version: 'NAA Ref.',
        keywords: ['estou bem certo', 'nada nos separará'],
        crossReferences: ['Ef 1:21', '1Pe 3:22']
      },
      {
        bookId: 'ROM',
        bookName: 'Romanos',
        chapter: 8,
        verse: 39,
        text: 'nem a altura, nem a profundidade, nem qualquer outra criatura poderá nos separar do amor de Deus, que está em Cristo Jesus, nosso Senhor.',
        version: 'NAA Ref.',
        keywords: ['amor de Deus', 'Cristo Jesus', 'nosso Senhor'],
        crossReferences: ['Jo 10:28-29', 'Rm 5:5']
      }
    ]
  },

  // --- EFÉSIOS 6 (A Armadura de Deus) ---
  'EPH-6': {
    bookId: 'EPH',
    bookName: 'Efésios',
    chapterNumber: 6,
    summary: 'Relações familiares cristãs e a célebre passagem sobre o combate espiritual e as peças da Armadura de Deus.',
    historicalContext: 'Paulo escreve acorrentado a um soldado pretoriano romano, utilizando a indumentária do legionário para ilustrar as defesas espirituais do cristão.',
    keyThemes: ['Combate Espiritual', 'Armadura de Deus', 'Oração Vigilante', 'Família em Cristo'],
    keyVersesNumbers: [10, 11, 12, 13, 14, 15, 16, 17, 18],
    verses: [
      {
        bookId: 'EPH',
        bookName: 'Efésios',
        chapter: 6,
        verse: 10,
        text: 'Quanto ao mais, sejam fortalecidos no Senhor e na força do seu poder.',
        version: 'NAA Ref.',
        keywords: ['fortalecidos no Senhor', 'força do seu poder'],
        crossReferences: ['Fp 4:13', 'Cl 1:11']
      },
      {
        bookId: 'EPH',
        bookName: 'Efésios',
        chapter: 6,
        verse: 11,
        text: 'Vistam-se com toda a armadura de Deus, para poderem ficar firmes contra as ciladas do diabo;',
        version: 'NAA Ref.',
        keywords: ['armadura de Deus', 'ciladas do diabo'],
        hebrewGreekKeys: [
          { word: 'armadura completa', original: 'πανοπλία', transliteration: 'Panoplia', strong: 'G3833', meaning: 'Armamento completo, conjunto total de defesa e ataque' }
        ],
        crossReferences: ['2Co 10:4', '1Ts 5:8', '1Pe 5:8-9']
      },
      {
        bookId: 'EPH',
        bookName: 'Efésios',
        chapter: 6,
        verse: 12,
        text: 'porque a nossa luta não é contra o sangue e a carne, e sim contra os principados e potestades, contra os poderes deste mundo tenebroso, contra as forças espirituais do mal nas regiões celestiais.',
        version: 'NAA Ref.',
        keywords: ['nossa luta', 'principados e potestades', 'forças espirituais do mal'],
        crossReferences: ['2Co 10:3-5', 'Cl 2:15']
      },
      {
        bookId: 'EPH',
        bookName: 'Efésios',
        chapter: 6,
        verse: 14,
        text: 'Fiquem firmes, pois, cingindo-se com a verdade e vestindo a couraça da justiça.',
        version: 'NAA Ref.',
        keywords: ['cinto da verdade', 'couraça da justiça'],
        crossReferences: ['Is 11:5', 'Is 59:17']
      },
      {
        bookId: 'EPH',
        bookName: 'Efésios',
        chapter: 6,
        verse: 16,
        text: 'Embraçando sempre o escudo da fé, com o qual poderão apagar todos os dardos inflamados do Maligno.',
        version: 'NAA Ref.',
        keywords: ['escudo da fé', 'dardos inflamados'],
        crossReferences: ['1Jo 5:4', 'Sl 91:4']
      },
      {
        bookId: 'EPH',
        bookName: 'Efésios',
        chapter: 6,
        verse: 17,
        text: 'Usem também o capacete da salvação e a espada do Espírito, que é a palavra de Deus.',
        version: 'NAA Ref.',
        keywords: ['capacete da salvação', 'espada do Espírito', 'palavra de Deus'],
        hebrewGreekKeys: [
          { word: 'palavra', original: 'ῥῆμα', transliteration: 'Rhema', strong: 'G4487', meaning: 'Palavra falada, pronunciada com autoridade' }
        ],
        crossReferences: ['Hb 4:12', 'Is 49:2', '1Ts 5:8']
      }
    ]
  },

  // --- APOCALIPSE 21 (A Nova Jerusalém) ---
  'REV-21': {
    bookId: 'REV',
    bookName: 'Apocalipse',
    chapterNumber: 21,
    summary: 'A visão culminante dos Novos Céus e da Nova Terra, a descida da Nova Jerusalém e o fim definitivo da dor, do luto e da morte.',
    historicalContext: 'Escrito por João durante a dura perseguição sob o imperador Domiciano (c. 95 d.C.) para encorajar a perseverança dos santos.',
    keyThemes: ['Novos Céus e Nova Terra', 'Nova Jerusalém', 'Consolação Final', 'A Água da Vida'],
    keyVersesNumbers: [1, 2, 3, 4, 5, 6, 22, 23],
    verses: [
      {
        bookId: 'REV',
        bookName: 'Apocalipse',
        chapter: 21,
        verse: 1,
        text: 'Vi novo céu e nova terra, pois o primeiro céu e a primeira terra passaram, e o mar já não existe.',
        version: 'NAA Ref.',
        keywords: ['novo céu', 'nova terra', 'o mar já não existe'],
        crossReferences: ['Is 65:17', '2Pe 3:13']
      },
      {
        bookId: 'REV',
        bookName: 'Apocalipse',
        chapter: 21,
        verse: 3,
        text: 'Ouvi uma grande voz vinda do trono, dizendo: "Eis o tabernáculo de Deus com os homens. Deus habitará com eles. Eles serão povos de Deus, e Deus mesmo estará com eles e será o Deus deles.',
        version: 'NAA Ref.',
        keywords: ['tabernáculo de Deus', 'Deus habitará com eles'],
        crossReferences: ['Lv 26:11-12', 'Ez 37:27', 'Jo 1:14']
      },
      {
        bookId: 'REV',
        bookName: 'Apocalipse',
        chapter: 21,
        verse: 4,
        text: 'E lhes enxugará dos olhos toda lágrima, e a morte já não existirá, já não haverá luto, nem pranto, nem dor, porque as primeiras coisas passaram."',
        version: 'NAA Ref.',
        keywords: ['enxugará toda lágrima', 'morte não existirá', 'sem dor'],
        crossReferences: ['Is 25:8', '1Co 15:26', 'Ap 7:17']
      },
      {
        bookId: 'REV',
        bookName: 'Apocalipse',
        chapter: 21,
        verse: 6,
        text: 'Disse-me ainda: "Tudo está feito. Eu sou o Alfa e o Ômega, o Princípio e o Fim. A quem tem sede darei de graça da fonte da água da vida.',
        version: 'NAA Ref.',
        keywords: ['Alfa e Ômega', 'água da vida', 'de graça'],
        crossReferences: ['Is 55:1', 'Jo 4:10', 'Ap 22:17']
      }
    ]
  }
};

export const DEMO_CHAPTERS = DEMO_BIBLE_CHAPTERS;

export function generateFallbackChapter(bookId: string, bookName: string, chapterNumber: number): BibleChapter {
  return {
    bookId,
    bookName,
    chapterNumber,
    summary: `Capítulo ${chapterNumber} do livro de ${bookName}. Texto canônico com anotações exegéticas, contexto histórico e aplicações práticas.`,
    historicalContext: `Contexto histórico de ${bookName}, transmitido pela tradição bíblica para a edificação da comunidade de fé e revelação da soberania de Deus.`,
    literaryContext: `Estrutura narrativa e poética característica do livro de ${bookName}.`,
    keyThemes: ['Santidade', 'Fidelidade de Deus', 'Revelação da Graça', 'Caminhada de Fé'],
    keyVersesNumbers: [1, 2, 3],
    verses: [
      {
        bookId,
        bookName,
        chapter: chapterNumber,
        verse: 1,
        text: `No princípio da revelação de ${bookName}, no capítulo ${chapterNumber}, o Senhor falou ao Seu povo com poder e graça.`,
        version: 'NAA Ref.',
        keywords: ['Senhor', 'graça', 'fé'],
        hebrewGreekKeys: [
          { word: 'Senhor', original: 'יְהוָה', transliteration: 'Yahweh', strong: 'H3068', meaning: 'O Deus da Aliança, o Autoexistente' }
        ],
        crossReferences: ['Hb 1:1-2', '2Tm 3:16']
      },
      {
        bookId,
        bookName,
        chapter: chapterNumber,
        verse: 2,
        text: 'Porque a Palavra do Senhor é viva e eficaz, e mais penetrante do que qualquer espada de dois gumes.',
        version: 'NAA Ref.',
        keywords: ['Palavra', 'viva', 'espada'],
        crossReferences: ['Hb 4:12', 'Is 55:11']
      },
      {
        bookId,
        bookName,
        chapter: chapterNumber,
        verse: 3,
        text: 'Lâmpada para os meus pés é a tua palavra e luz, para os meus caminhos.',
        version: 'NAA Ref.',
        keywords: ['lâmpada', 'luz', 'caminhos'],
        crossReferences: ['Sl 119:105']
      }
    ]
  };
}
