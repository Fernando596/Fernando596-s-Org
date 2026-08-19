import { BiblicalCharacter } from '../types';

export const BIBLICAL_CHARACTERS: BiblicalCharacter[] = [
  {
    id: 'abraao',
    name: 'Abraão',
    hebrewOrGreekName: 'אַבְרָהָם (Avraham)',
    nameMeaning: 'Pai de uma multidão de nações (antes Abrão: "Pai exaltado")',
    category: 'Patriarcas',
    role: 'Patriarca do Povo de Deus, Amigo de Deus e Pai da Fé',
    period: 'Era Patriarcal',
    approximateDate: 'c. 2166–1991 a.C.',
    family: 'Esposo de Sara; pai de Ismael (com Hagar) e Isaque (com Sara); irmão de Naor e Harã; tio de Ló.',
    genealogy: 'Filho de Terá, descendente de Sem (filho de Noé).',
    biography: 'Nascido em Ur dos Caldeus, Abraão foi chamado soberanamente por Deus aos 75 anos para deixar sua terra e parentela em direção a Canaã. Recebeu a promessa da Aliança de uma descendência inumerável e da posse da terra. Provou sua fé ao obedecer à ordem do sacrifício de Isaque no Monte Moriá, onde o Senhor proveu o cordeiro substituto.',
    majorEvents: [
      'Chamado divino em Harã e partida para Canaã (Gn 12)',
      'Separação pacífica de seu sobrinho Ló (Gn 13)',
      'Encontro com Melquisedeque, rei de Salém (Gn 14)',
      'A Aliança da promessa e justificação pela fé (Gn 15)',
      'A circuncisão como sinal pactual e mudança de nome (Gn 17)',
      'Intercessão corajosa pelas cidades de Sodoma e Gomorra (Gn 18)',
      'Nascimento do filho da promessa, Isaque (Gn 21)',
      'A provação no Monte Moriá — Yahweh Jireh (Gn 22)'
    ],
    relationships: [
      { relation: 'Esposa', name: 'Sara' },
      { relation: 'Filho da promessa', name: 'Isaque' },
      { relation: 'Sobrinho', name: 'Ló' },
      { relation: 'Sacerdote contemporâneo', name: 'Melquisedeque' }
    ],
    biblicalReferences: ['Gn 11-25', 'Rm 4:1-25', 'Gl 3:6-9', 'Hb 11:8-19', 'Tg 2:21-23'],
    places: ['Ur dos Caldeus', 'Harã', 'Siquém', 'Hebrom (Carvalhais de Manre)', 'Monte Moriá', 'Berseba'],
    lessons: [
      'A verdadeira fé se manifesta em obediência pronta, mesmo sem saber o destino exato.',
      'A justificação é alcançada pela fé nas promessas divinas, não por mérito humano.',
      'A oração intercessória eficaz é motivada pela compaixão e pelo senso da justiça santa de Deus.'
    ],
    theologicalSignificance: 'Abraão é o pai espiritual de todos os que creem. A Aliança Abraâmica (Gn 12:1-3) é a base de toda a história da redenção cósmica que culmina em Cristo Jesus.',
    controversiesOrDebates: 'Debate acadêmico sobre a cronologia alta (século XXI a.C.) versus baixa (século XIX a.C.) e o contexto dos costumes matrimoniais e de adoção registrados nos tabletes de Nuzi.',
    keyVerses: ['Gn 12:1-3', 'Gn 15:6', 'Gn 22:14', 'Rm 4:3', 'Hb 11:8']
  },
  {
    id: 'moises',
    name: 'Moisés',
    hebrewOrGreekName: 'מֹשֶׁה (Mosheh)',
    nameMeaning: 'Tirado das águas / Extraído',
    category: 'Profetas',
    role: 'Libertador de Israel, Legislador da Aliança e Mediador no Sinai',
    period: 'Êxodo e Peregrinação no Deserto',
    approximateDate: 'c. 1526–1406 a.C.',
    family: 'Filho de Anrão e Joquebede (da tribo de Levi); irmão de Miriã e Arão; casado com Zípora; pai de Gérson e Eliézer.',
    genealogy: 'Tribo de Levi.',
    biography: 'Salvo das águas do Nilo pela filha do Faraó, foi educado em toda a sabedoria do Egito. Aos 40 anos tentou libertar seus compatriotas pela força e fugiu para Midiã, onde pastoreou por 40 anos. Aos 80 anos, teve a teofania da sarça ardente no Monte Horebe. Liderou a saída de Israel através das Dez Pragas, abriu o Mar Vermelho, recebeu a Lei no Sinai e conduziu o povo até as portas da Terra Prometida.',
    majorEvents: [
      'Resgate das águas do Nilo e adoção na corte real (Êx 2)',
      'O encontro com Yahweh na sarça ardente (Êx 3)',
      'O confronto com Faraó e as Dez Pragas (Êx 7-12)',
      'A instituição da Páscoa e a travessia do Mar Vermelho (Êx 12-14)',
      'A promulgação dos Dez Mandamentos no Sinai (Êx 19-20)',
      'A construção e dedicação do Tabernáculo (Êx 25-40)',
      'A intercessão pelo povo após o bezerro de ouro (Êx 32)',
      'A serpente de bronze no deserto (Nm 21)',
      'Os discursos de despedida em Deuteronômio e morte no Monte Nebo (Dt 34)'
    ],
    relationships: [
      { relation: 'Irmão e Sumo Sacerdote', name: 'Arão' },
      { relation: 'Irmã e profetisa', name: 'Miriã' },
      { relation: 'Sogro e conselheiro', name: 'Jetro (Reuel)' },
      { relation: 'Sucessor militar', name: 'Josué' }
    ],
    biblicalReferences: ['Êxodo', 'Levítico', 'Números', 'Deuteronômio', 'Sl 90', 'At 7:20-44', 'Hb 11:23-29'],
    places: ['Egito (Gósen)', 'Midiã', 'Monte Horebe/Sinai', 'Cades-Barneia', 'Planícies de Moabe', 'Monte Nebo'],
    lessons: [
      'A mansidão bíblica não é fraqueza, mas poder soberanamente canalizado para a glória de Deus.',
      'A liderança espiritual requer intimidade com Deus "face a face".',
      'Até mesmo os maiores servos enfrentam consequências severas quando desobedecem publicamente a Deus.'
    ],
    theologicalSignificance: 'Moisés tipifica a Cristo como Libertador, Legislador e Profeta prometido (Dt 18:15). A Antiga Aliança dada por Moisés encontra seu cumprimento perfeito na Graça e na Verdade por Jesus Cristo (Jo 1:17).',
    controversiesOrDebates: 'Discussão sobre as teorias documentárias (Hipótese Graf-Wellhausen) vs. autoria mosaica substancial com posterior atualização redacional.',
    keyVerses: ['Êx 3:14', 'Êx 33:11', 'Nm 12:3', 'Dt 18:15', 'Dt 34:10-12']
  },
  {
    id: 'davi',
    name: 'Davi',
    hebrewOrGreekName: 'דָּוִד (Dawid)',
    nameMeaning: 'Amado / Querido',
    category: 'Reis',
    role: 'Segundo Rei de Israel, Salmista e Homem Segundo o Coração de Deus',
    period: 'Monarquia Unida',
    approximateDate: 'c. 1040–970 a.C.',
    family: 'Oitavo filho de Jessé; pai de Salomão, Absalão, Adonias, Amnom, Tamar; esposo de Bate-Seba, Abigail, Mical, etc.',
    genealogy: 'Descendente de Judá, Perez, Boaz e Rute.',
    biography: 'Ungido em segredo em Belém pelo profeta Samuel enquanto ainda era pastor. Derrotou o gigante Golias com fé no Deus vivo. Fugiu por anos da perseguição ciumenta de Saul. Reinou 7 anos em Hebrom sobre Judá e 33 anos em Jerusalém sobre todo o Israel unificado. Conquistou Jerusalém, transformou-a em capital religiosa e política e compôs a maior parte dos Salmos.',
    majorEvents: [
      'A unção secreta em Belém (1Sm 16)',
      'A vitória épica sobre Golias no Vale de Elá (1Sm 17)',
      'A aliança fraterna de amizade com Jônatas (1Sm 18-20)',
      'Poupando a vida de Saul na caverna de En-Gedi (1Sm 24)',
      'Coroação em Hebrom e conquista de Jerusalém (2Sm 2; 5)',
      'O transporte da Arca da Aliança para Sião (2Sm 6)',
      'A Aliança Eterna de Deus com a Casa de Davi (2Sm 7)',
      'A queda com Bate-Seba e o arrependimento do Salmo 51 (2Sm 11-12)',
      'A rebelião trágica de seu filho Absalão (2Sm 15-18)',
      'A entrega dos planos do Templo a Salomão (1Cr 28)'
    ],
    relationships: [
      { relation: 'Amigo fiel', name: 'Jônatas' },
      { relation: 'Profeta conselheiro', name: 'Natã' },
      { relation: 'Filho e sucessor', name: 'Salomão' },
      { relation: 'General do exército', name: 'Joabe' }
    ],
    biblicalReferences: ['1Sm 16-31', '2Sm 1-24', '1Rs 1-2', '1Cr 11-29', 'Salmos', 'At 13:22', 'Rm 1:3'],
    places: ['Belém', 'Vale de Elá', 'Caverna de Adulão', 'En-Gedi', 'Hebrom', 'Jerusalém (Cidade de Davi)'],
    lessons: [
      'Deus não olha para a aparência exterior, mas esquadrinha o coração.',
      'O verdadeiro arrependimento não busca desculpas, mas confessa e suplica a misericórdia purificadora de Deus.',
      'A confiança nos momentos de perseguição produz hinos imortais de oração e louvor.'
    ],
    theologicalSignificance: 'A Aliança Davídica (2Sm 7) é o pilar da esperança messiânica. Jesus é repetidamente proclamado como o "Filho de Davi" que reinará para sempre no trono eterno.',
    controversiesOrDebates: 'A historicidade da monarquia davídica e as evidências arqueológicas da Estela de Tel Dã (mencionando a "Casa de Davi").',
    keyVerses: ['1Sm 16:7', '2Sm 7:12-16', 'Sl 23:1', 'Sl 51:10', 'At 13:22']
  },
  {
    id: 'elias',
    name: 'Elias',
    hebrewOrGreekName: 'אֵלִיָּהוּ (Eliyahu)',
    nameMeaning: 'Meu Deus é Yahweh',
    category: 'Profetas',
    role: 'Profeta de Fogo no Reino do Norte, Defensor do Monoteísmo',
    period: 'Reino Dividido (Norte / Israel)',
    approximateDate: 'c. 875–848 a.C.',
    family: 'Elias, o tisbita, dos moradores de Gileade.',
    biography: 'Surgiu subitamente durante o reinado do ímpio Acabe e de Jezabel, que haviam introduzido o culto a Baal e Aserá. Decretou três anos e meio de seca, foi alimentado por corvos e sustentado pela viúva de Sarepta. Desafiou 450 profetas de Baal no Monte Carmelo, onde fogo caiu do céu. Após vencer a idolatria, enfrentou depressão em Horebe e ouviu a voz mansa e suave de Deus. Foi arrebatado ao céu em um redemoinho com carros de fogo.',
    majorEvents: [
      'Profecia da grande seca a Acabe e retiro junto ao ribeiro de Querite (1Rs 17)',
      'Multiplicação da farinha e do azeite da viúva de Sarepta e ressurreição de seu filho (1Rs 17)',
      'O grande duelo contra os profetas de Baal no Monte Carmelo (1Rs 18)',
      'Oração fervorosa pelo retorno da chuva (1Rs 18)',
      'Fuga de Jezabel, depressão e o encontro com Deus no sussurro suave em Horebe (1Rs 19)',
      'O chamado e unção de Eliseu com o manto (1Rs 19)',
      'Denúncia do assassinato judicial de Nabote (1Rs 21)',
      'Arrebatamento aos céus em um redemoinho (2Rs 2)',
      'Aparição no Monte da Transfiguração ao lado de Moisés e Jesus (Mt 17)'
    ],
    relationships: [
      { relation: 'Discípulo e sucessor', name: 'Eliseu' },
      { relation: 'Inimigos reais', name: 'Rei Acabe e Rainha Jezabel' },
      { relation: 'Mordomo piedoso', name: 'Obadias' }
    ],
    biblicalReferences: ['1Rs 17-21', '2Rs 1-2', 'Ml 4:5-6', 'Mt 17:1-13', 'Lc 1:17', 'Tg 5:17-18'],
    places: ['Gileade', 'Ribeiro de Querite', 'Sarepta', 'Monte Carmelo', 'Berseba', 'Monte Horebe', 'Rio Jordão'],
    lessons: [
      'Deus sustenta milagrosamente seus servos nas horas de maior escassez.',
      'O zelo corajoso por Deus desmascara o vazio dos ídolos culturais contemporâneos.',
      'Na exaustão emocional e espiritual, Deus não nos descarta; Ele nos alimenta, descansa e fala em ternura.'
    ],
    theologicalSignificance: 'Elias personifica os Profetas do Antigo Testamento. Seu ministério preparatório é tipificado por João Batista, o precursor do Messias.',
    controversiesOrDebates: 'Interpretações sobre o cumprimento escatológico da profecia de Malaquias 4:5 ("Eis que vos enviarei o profeta Elias").',
    keyVerses: ['1Rs 18:21', '1Rs 18:37-39', '1Rs 19:11-12', 'Ml 4:5', 'Tg 5:17']
  },
  {
    id: 'pedro',
    name: 'Apóstolo Pedro (Simão Barjonas)',
    hebrewOrGreekName: 'Πέτρος (Petros) / שִׁמְעוֹן (Shim’on)',
    nameMeaning: 'Pedra / Rocha (Cefas em aramaico)',
    category: 'Apóstolos',
    role: 'Líder dos Doze Apóstolos, Pregador no Pentecostes e Pilar da Igreja',
    period: 'Ministério de Jesus e Igreja Primitiva',
    approximateDate: 'c. 1 a.C. – 67 d.C.',
    family: 'Filho de Jonas (ou João); irmão de André; casado (sua sogra foi curada por Jesus).',
    genealogy: 'Galileu de Betsaida.',
    biography: 'Pescador impetuoso no Mar da Galileia, foi chamado por Jesus para ser "pescador de homens". Foi o primeiro a confessar explicitamente que Jesus era o Cristo, o Filho do Deus vivo. Caminhou sobre as águas, esteve na Transfiguração e no Getsêmani. Negou a Cristo três vezes sob medo, mas foi restaurado por Jesus na praia da Galileia. Tornou-se o principal porta-voz em Pentecostes, abrindo as portas do evangelho para judeus e gentios (Cornélio). Escreveu duas epístolas e foi martirizado em Roma.',
    majorEvents: [
      'Chamado às margens do Mar da Galileia após a pesca milagrosa (Lc 5)',
      'Caminhando sobre as águas em direção a Jesus (Mt 14)',
      'A Grande Confissão em Cesareia de Filipe (Mt 16)',
      'A visão gloriosa da Transfiguração (Mt 17)',
      'A última ceia, lava-pés e a advertência de negação (Jo 13)',
      'O corte da orelha de Malco e a tríplice negação no pátio do sumo sacerdote (Lc 22)',
      'A corrida ao túmulo vazio na manhã da Páscoa (Jo 20)',
      'A restauração com a tríplice pergunta: "Simão, tu me amas?" (Jo 21)',
      'O sermão de Pentecostes e conversão de 3.000 pessoas (At 2)',
      'Cura do coxo na porta Formosa e testemunho perante o Sinédrio (At 3-4)',
      'A visão do lençol em Jope e a pregação a Cornélio em Cesareia (At 10)',
      'Libertação milagrosa da prisão por um anjo (At 12)'
    ],
    relationships: [
      { relation: 'Mestre Divino', name: 'Jesus Cristo' },
      { relation: 'Irmão apóstolo', name: 'André' },
      { relation: 'Companheiros do círculo íntimo', name: 'Tiago e João' },
      { relation: 'Cooperador apostólico', name: 'João Marcos e Silas' }
    ],
    biblicalReferences: ['Evangelhos', 'Atos 1-15', 'Gálatas 1-2', '1 Pedro', '2 Pedro'],
    places: ['Betsaida', 'Cafarnaum', 'Mar da Galileia', 'Cesareia de Filipe', 'Jerusalém', 'Jope', 'Cesareia Marítima', 'Antioquia', 'Roma'],
    lessons: [
      'Nossos fracassos e quedas não anulam o chamado de Deus quando há genuíno arrependimento e amor.',
      'O poder transformador do Espírito Santo transforma covardia em ousadia inquebrantável.',
      'A liderança cristã deve ser exercida no pastoreio humilde das ovelhas, sem autoritarismo ganancioso.'
    ],
    theologicalSignificance: 'Pedro usou as "chaves do Reino" para abrir o anúncio do Evangelho aos judeus (Atos 2), samaritanos (Atos 8) e gentios (Atos 10).',
    controversiesOrDebates: 'O debate exegético entre a interpretação católica e protestante de Mateus 16:18 ("sobre esta pedra edificarei a minha igreja") e o confronto com Paulo em Antioquia (Gl 2).',
    keyVerses: ['Mt 16:16-18', 'Lc 22:31-32', 'Jo 21:17', 'At 2:38', '1Pe 2:9']
  },
  {
    id: 'paulo',
    name: 'Apóstolo Paulo (Saulo de Tarso)',
    hebrewOrGreekName: 'Παῦλος (Paulos) / שָׁאוּל (Sha’ul)',
    nameMeaning: 'Pequeno / Humilde (antes Saulo: "Desejado / Pedido")',
    category: 'Apóstolos',
    role: 'Apóstolo dos Gentios, Teólogo do Novo Testamento e Missionário Global',
    period: 'Igreja Primitiva e Expansão Apostólica',
    approximateDate: 'c. 5 d.C. – 67 d.C.',
    family: 'Da tribo de Benjamim, cidadão romano por nascimento.',
    genealogy: 'Hebreu de hebreus, fariseu irrepreensível segundo a Lei.',
    biography: 'Nascido em Tarso da Cilícia e educado em Jerusalém aos pés do célebre mestre Gamaliel. Perseguia com fúria os cristãos primitivos até ser confrontado pela luz ofuscante do Cristo Ressuscitado na estrada de Damasco. Converteu-se radicalmente e dedicou o resto de sua vida a plantar igrejas no Império Romano através de três grandes viagens missionárias. Escreveu 13 epístolas canônicas que formam a espinha dorsal da doutrina cristã.',
    majorEvents: [
      'Presença no apedrejamento de Estêvão (At 7:58)',
      'O encontro dramático com Jesus no caminho de Damasco (At 9)',
      'Ministério de discipulado em Antioquia da Síria com Barnabé (At 11)',
      'Primeira Viagem Missionária: Chipre e Galácia (At 13-14)',
      'O Concílio Apostólico de Jerusalém (At 15)',
      'Segunda Viagem Missionária: Filipos, Tessalônica, Atenas e Corinto (At 16-18)',
      'Discurso no Areópago de Atenas sobre o "Deus Desconhecido" (At 17)',
      'Terceira Viagem Missionária: três anos de ministério poderoso em Éfeso (At 19-20)',
      'Prisão no Templo de Jerusalém e apelo para César (At 21-26)',
      'Naufrágio em Malta e chegada a Roma em prisão domiciliar (At 27-28)',
      'Martírio sob o imperador Nero (c. 67 d.C.)'
    ],
    relationships: [
      { relation: 'Primeiro incentivador', name: 'Barnabé' },
      { relation: 'Filho na fé', name: 'Timóteo e Tito' },
      { relation: 'Médico companheiro de viagem', name: 'Lucas' },
      { relation: 'Casal de cooperadores', name: 'Áquila e Priscila' }
    ],
    biblicalReferences: ['Atos 7:58-28:31', 'Romanos a Filemom', '2Pe 3:15-16'],
    places: ['Tarso', 'Damasco', 'Jerusalém', 'Antioquia', 'Filipos', 'Tessalônica', 'Atenas', 'Corinto', 'Éfeso', 'Roma'],
    lessons: [
      'Ninguém está tão longe que a graça soberana de Deus não possa alcançar e transformar.',
      'A justificação diante de Deus decorre unicamente da fé na obra vicária de Cristo, sem méritos das obras da lei.',
      'O sofrimento por amor ao Evangelho é ocasião para que o poder de Deus se aperfeiçoe em nossa fraqueza.'
    ],
    theologicalSignificance: 'Paulo sistematizou a compreensão apostólica da Graça, Justificação pela Fé, Eclesiologia (Corpo de Cristo), Cristologia Cósmica e Escatologia.',
    controversiesOrDebates: 'A Nova Perspectiva sobre Paulo (NPP - Sanders, Wright, Dunn) em diálogo com a visão Reformada Tradicional clássica sobre obras da lei e justiça imputada.',
    keyVerses: ['Rm 1:16-17', 'Rm 8:38-39', 'Gl 2:20', 'Fp 1:21', '2Tm 4:7-8']
  },
  {
    id: 'maria',
    name: 'Maria (Mãe de Jesus)',
    hebrewOrGreekName: 'Μαριάμ (Mariam) / מִרְיָם (Miryam)',
    nameMeaning: 'Amada / Rebelde / Senhora',
    category: 'Mulheres da Bíblia',
    role: 'Mãe Terrena do Messias, Serva Humilde e Testemunha da Cruz e Pentecostes',
    period: 'Nascimento de Jesus e Igreja Primitiva',
    approximateDate: 'c. 20 a.C. – 50 d.C.',
    family: 'Esposa de José; mãe de Jesus (por concepção virginal do Espírito Santo) e de Tiago, José, Simão, Judas e irmãs; prima de Isabel.',
    genealogy: 'Descendente da linhagem real de Davi (tribo de Judá).',
    biography: 'Jovem piedosa de Nazaré da Galileia, noiva do carpinteiro José. Recebeu o anúncio do arcanjo Gabriel de que conceberia o Salvador pelo poder do Altíssimo e respondeu com submissão incondicional. Entoou o célebre hino de exaltação (Magnificat). Deu à luz a Jesus em Belém, guardava todas as palavras em seu coração, acompanhou o ministério de Jesus até a agonia na cruz e esteve reunida em oração no cenáculo em Pentecostes.',
    majorEvents: [
      'A Anunciação pelo anjo Gabriel em Nazaré (Lc 1:26-38)',
      'Visita a Isabel nas montanhas de Judá e o cântico do Magnificat (Lc 1:39-56)',
      'Nascimento virginal de Jesus na manjedoura em Belém (Lc 2:1-20)',
      'Apresentação no Templo e profecia de Simeão da espada na alma (Lc 2:21-35)',
      'Fuga para o Egito para escapar do massacre de Herodes (Mt 2:13-23)',
      'Busca pelo menino Jesus no Templo em Jerusalém (Lc 2:41-52)',
      'Intervenção nas Bodas de Caná ("Fazei tudo o que ele vos disser") (Jo 2:1-11)',
      'Aos pés da cruz junto ao apóstolo João (Jo 19:25-27)',
      'Reunida com os discípulos no cenáculo em oração (At 1:14)'
    ],
    relationships: [
      { relation: 'Filho Divino', name: 'Jesus Cristo' },
      { relation: 'Esposo justo', name: 'José' },
      { relation: 'Parenta', name: 'Isabel' },
      { relation: 'Guardião adotivo na cruz', name: 'Apóstolo João' }
    ],
    biblicalReferences: ['Mateus 1-2', 'Lucas 1-2', 'João 2; 19', 'Atos 1:14'],
    places: ['Nazaré', 'Belém', 'Egito', 'Jerusalém', 'Caná da Galileia'],
    lessons: [
      'A verdadeira grandeza diante de Deus se encontra na disponibilidade humilde e submissa à Sua vontade ("Eis aqui a serva do Senhor").',
      'A fé genuína medita pacientemente nas promessas divinas mesmo diante do mistério e da dor.',
      'O conselho universal de Maria permanece para toda a humanidade: "Fazei tudo o que Ele vos disser".'
    ],
    theologicalSignificance: 'Instrumento providencial da Encarnação do Verbo eterno, cumprindo a profecia de Isaías 7:14.',
    controversiesOrDebates: 'Divergências teológicas entre os dogmas marianos da Igreja Católica (Imaculada Conceição, Assunção, Virgindade Perpétua) e a visão Bíblica Protestante (maternidade virginal de Jesus, modelo de fé e mulher abençoada entre as mulheres).',
    keyVerses: ['Lc 1:38', 'Lc 1:46-49', 'Jo 2:5', 'Jo 19:26-27', 'At 1:14']
  },
  {
    id: 'ester',
    name: 'Rainha Ester (Hadassa)',
    hebrewOrGreekName: 'אֶסְתֵּר (Ester) / הֲדַסָּה (Hadassah)',
    nameMeaning: 'Estrela (persa) / Murta perfumada (hebraico)',
    category: 'Mulheres da Bíblia',
    role: 'Rainha do Império Persa, Heroína e Libertadora do Povo Judeu',
    period: 'Pós-Exílio e Período Persa',
    approximateDate: 'c. 480 a.C.',
    family: 'Filha de Abiail, criada por seu primo mais velho Mardoqueu (da tribo de Benjamim).',
    genealogy: 'Tribo de Benjamim (descendente de Quis).',
    biography: 'Órfã judia exilada na capital persa de Susã. Sua beleza e graça cativaram o rei Assuero (Xerxes I), que a coroou rainha. Quando o ministro Hamã decretou a aniquilação de todos os judeus do império, Ester arriscou a própria vida entrando na presença do rei sem ser chamada, após três dias de jejum e oração, desmascarando a trama conspiratória e salvando seu povo.',
    majorEvents: [
      'Escolha e coroação como rainha de Susã (Et 2)',
      'O complô genocida tramado pelo amalequita Hamã (Et 3)',
      'O desafio profético de Mardoqueu: "Quem sabe se não foi para um momento como este...?" (Et 4)',
      'O jejum de três dias e a corajosa decisão: "Se perecer, pereci" (Et 4)',
      'Os dois banquetes estratégicos com o rei e Hamã (Et 5; 7)',
      'O desmascaramento de Hamã e a inversão soberana dos acontecimentos (Et 7)',
      'O decreto real de defesa e a vitória do povo (Et 8-9)',
      'A instituição da Festa de Purim (Et 9)'
    ],
    relationships: [
      { relation: 'Primo e mentor', name: 'Mardoqueu' },
      { relation: 'Esposo monarca', name: 'Rei Assuero (Xerxes I)' },
      { relation: 'Antagonista', name: 'Hamã, o agagita' }
    ],
    biblicalReferences: ['Livro de Ester'],
    places: ['Susã (capital do Império Aquemênida)'],
    lessons: [
      'Deus age de forma invisível e providencial nos bastidores da história para preservar Seus propósitos.',
      'Oração e jejum devem preceder ações estratégicas e de alto risco.',
      'Posições de influência e privilégio nos são concedidas para cumprir os propósitos santos de Deus em favor do próximo.'
    ],
    theologicalSignificance: 'O livro de Ester demonstra a preservação da semente de Abraão contra a tentativa de genocídio satânico, garantindo a linhagem da qual nasceria o Messias.',
    controversiesOrDebates: 'O fato de o Nome de Deus não ser explicitamente mencionado no texto hebraico de Ester (embora Sua providência perpasse cada versículo).',
    keyVerses: ['Et 4:14', 'Et 4:16', 'Et 8:17', 'Et 9:22']
  }
];
