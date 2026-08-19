import React, { useState, useEffect } from 'react';
import {
  Search,
  BookOpen,
  Users,
  MapPin,
  Clock,
  Sparkles,
  Layers,
  Scroll,
  Award,
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  Filter,
  Share2,
  Calendar,
  Compass,
  ArrowRight,
  Info,
} from 'lucide-react';
import { ApiService } from '../services/api';
import {
  BibleCharacterEntity,
  BiblePlaceEntity,
  HistoricalPeriodEntity,
  ReligiousGroupEntity,
  BiblicalFestivalEntity,
  TheologicalConceptEntity,
  OriginalLanguageTerm,
  HybridSearchResult,
} from '../knowledge/types';

interface KnowledgeExplorerViewProps {
  onAskAI?: (prompt: string, mode?: string) => void;
  onNavigateVerse?: (book: string, chapter: number) => void;
}

export const KnowledgeExplorerView: React.FC<KnowledgeExplorerViewProps> = ({
  onAskAI,
  onNavigateVerse,
}) => {
  const [activeTab, setActiveTab] = useState<
    'search' | 'characters' | 'places' | 'timeline' | 'jewish_context' | 'lexicon' | 'theology'
  >('characters');

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<HybridSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Entities state
  const [characters, setCharacters] = useState<BibleCharacterEntity[]>([]);
  const [places, setPlaces] = useState<BiblePlaceEntity[]>([]);
  const [periods, setPeriods] = useState<HistoricalPeriodEntity[]>([]);
  const [groups, setGroups] = useState<ReligiousGroupEntity[]>([]);
  const [festivals, setFestivals] = useState<BiblicalFestivalEntity[]>([]);
  const [theology, setTheology] = useState<TheologicalConceptEntity[]>([]);
  const [lexicon, setLexicon] = useState<OriginalLanguageTerm[]>([]);
  const [selectedEntity, setSelectedEntity] = useState<any | null>(null);
  const [entityGraph, setEntityGraph] = useState<any | null>(null);

  // Filters
  const [characterFilter, setCharacterFilter] = useState('all');
  const [placeFilter, setPlaceFilter] = useState('all');
  const [lexiconLang, setLexiconLang] = useState<'all' | 'hebrew' | 'greek'>('all');

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      const [charsData, placesData, periodsData, groupsData, festData, theoData, lexData] =
        await Promise.all([
          ApiService.getKnowledgeCharacters(),
          ApiService.getKnowledgePlaces(),
          ApiService.getKnowledgePeriods(),
          ApiService.getKnowledgeGroups(),
          ApiService.getKnowledgeFestivals(),
          ApiService.getKnowledgeTheology(),
          ApiService.getKnowledgeLexicon(),
        ]);

      setCharacters(charsData || []);
      setPlaces(placesData || []);
      setPeriods(periodsData || []);
      setGroups(groupsData || []);
      setFestivals(festData || []);
      setTheology(theoData || []);
      setLexicon(lexData || []);
    } catch (e) {
      console.error('Error loading knowledge data:', e);
    }
  };

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setActiveTab('search');
    try {
      const response = await ApiService.searchKnowledge({
        query: searchQuery,
        limit: 8,
      });
      setSearchResults(response.results || []);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setIsSearching(false);
    }
  };

  const openEntityModal = async (entity: any, type: string) => {
    setSelectedEntity({ ...entity, _type: type });
    try {
      const graph = await ApiService.getKnowledgeGraph(type, entity.id);
      setEntityGraph(graph);
    } catch (e) {
      setEntityGraph(null);
    }
  };

  const closeEntityModal = () => {
    setSelectedEntity(null);
    setEntityGraph(null);
  };

  const getTierBadge = (tier: number) => {
    switch (tier) {
      case 1:
        return { label: 'Tier 1: Texto Bíblico Primário', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' };
      case 2:
        return { label: 'Tier 2: Estruturado Bíblico', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' };
      case 3:
        return { label: 'Tier 3: Fontes Históricas & Acadêmicas', color: 'bg-blue-500/20 text-blue-300 border-blue-500/40' };
      case 4:
        return { label: 'Tier 4: Evidências Arqueológicas', color: 'bg-purple-500/20 text-purple-300 border-purple-500/40' };
      default:
        return { label: `Tier ${tier}: Tradição / Análise`, color: 'bg-slate-700 text-slate-300 border-slate-600' };
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#070B19] text-slate-100 pb-16">
      {/* Header Banner */}
      <div className="border-b border-slate-800/80 bg-gradient-to-r from-[#0C1226] via-[#0D1530] to-[#0A1024] px-4 py-8 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] text-xs font-semibold mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                Base de Conhecimento Bíblica Verificada
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                Enciclopédia & Grafo de Conhecimento
              </h1>
              <p className="text-sm sm:text-base text-slate-400 mt-1 max-w-2xl">
                Corpus estruturado em 7 camadas de autoridade histórica, contexto do Segundo Templo,
                léxico original e conexões relacionais.
              </p>
            </div>

            {/* Global Search Bar */}
            <form onSubmit={handleSearch} className="w-full md:w-96">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Pesquise personagens, lugares, termos, doutrinas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-24 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
                />
                <button
                  type="submit"
                  disabled={isSearching}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1 rounded-lg bg-[#C5A059] text-[#070B19] text-xs font-bold hover:bg-[#D8B46C] transition-colors"
                >
                  {isSearching ? '...' : 'Buscar'}
                </button>
              </div>
            </form>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto mt-8 pb-1 scrollbar-thin scrollbar-thumb-slate-800">
            {[
              { id: 'characters', label: 'Personagens', icon: Users, count: characters.length },
              { id: 'places', label: 'Lugares & Geografia', icon: MapPin, count: places.length },
              { id: 'timeline', label: 'Linha do Tempo', icon: Clock, count: periods.length },
              { id: 'jewish_context', label: 'Contexto Judaico & Festas', icon: Scroll, count: groups.length + festivals.length },
              { id: 'theology', label: 'Conceitos Teológicos', icon: BookOpen, count: theology.length },
              { id: 'lexicon', label: 'Léxico Original', icon: Award, count: lexicon.length },
              ...(searchResults.length > 0 || isSearching
                ? [{ id: 'search', label: 'Resultados da Busca', icon: Search, count: searchResults.length }]
                : []),
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#C5A059] text-[#070B19] shadow-lg shadow-[#C5A059]/20 font-bold'
                      : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isActive ? 'bg-black/20 text-[#070B19]' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 w-full">
        {/* SEARCH RESULTS TAB */}
        {activeTab === 'search' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                Resultados para: <span className="text-[#C5A059]">"{searchQuery}"</span>
              </h2>
              <span className="text-xs text-slate-400">{searchResults.length} itens encontrados</span>
            </div>

            {isSearching ? (
              <div className="p-12 text-center text-slate-400">
                <div className="animate-spin w-8 h-8 border-2 border-[#C5A059] border-t-transparent rounded-full mx-auto mb-3" />
                Realizando busca híbrida semântica e lexical...
              </div>
            ) : searchResults.length === 0 ? (
              <div className="p-12 rounded-2xl bg-slate-900/50 border border-slate-800 text-center text-slate-400">
                Nenhum resultado encontrado para o termo pesquisado. Tente palavras-chave como "Jerusalém", "Páscoa", "Fariseus" ou "Hesed".
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {searchResults.map((res, idx) => {
                  const badge = getTierBadge(res.sourceTier);
                  return (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-[#0B1020] border border-slate-800/90 hover:border-slate-700 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                            {badge.label}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            Score: {(res.finalScore * 10).toFixed(1)}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-white mb-2">{res.chunk.title}</h3>
                        <p className="text-xs text-slate-300 leading-relaxed mb-4">{res.chunk.content}</p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                        <div className="flex flex-wrap gap-1.5">
                          {res.chunk.metadata.topics?.slice(0, 3).map((t, tidx) => (
                            <span key={tidx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800/80 text-slate-400">
                              #{t}
                            </span>
                          ))}
                        </div>
                        {onAskAI && (
                          <button
                            onClick={() => onAskAI(`Explique em detalhes sobre: ${res.chunk.title}`)}
                            className="inline-flex items-center gap-1.5 text-xs text-[#C5A059] hover:underline font-semibold"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            Aprofundar na IA
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* CHARACTERS TAB */}
        {activeTab === 'characters' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">Personagens Canônicos</h2>
                <p className="text-xs text-slate-400">Genealogias, marcos históricos e conexões teológicas</p>
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={characterFilter}
                  onChange={(e) => setCharacterFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#C5A059]"
                >
                  <option value="all">Todos os Papéis</option>
                  <option value="Patriarca">Patriarcas</option>
                  <option value="Profeta">Profetas</option>
                  <option value="Rei">Reis</option>
                  <option value="Messias">Messias</option>
                  <option value="Apóstolo">Apóstolos</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {characters
                .filter((c) => characterFilter === 'all' || c.role.includes(characterFilter))
                .map((char) => (
                  <div
                    key={char.id}
                    className="p-5 rounded-2xl bg-[#0B1020] border border-slate-800/90 hover:border-[#C5A059]/50 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-base font-bold text-white group-hover:text-[#C5A059] transition-colors">
                            {char.name}
                          </h3>
                          <p className="text-xs text-[#C5A059] font-medium">{char.role}</p>
                        </div>
                        {char.historical_period && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono">
                            {char.historical_period.split('(')[0]}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4">{char.description}</p>

                      {char.major_events && char.major_events.length > 0 && (
                        <div className="mb-4">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                            Marcos Principais:
                          </p>
                          <div className="space-y-1">
                            {char.major_events.slice(0, 2).map((ev, idx) => (
                              <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                                <span>{ev}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 mt-2">
                      <button
                        onClick={() => openEntityModal(char, 'character')}
                        className="text-xs text-slate-300 hover:text-white font-semibold flex items-center gap-1"
                      >
                        Ver Grafo & Detalhes
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      {onAskAI && (
                        <button
                          onClick={() => onAskAI(`Faça uma análise exegética e teológica detalhada sobre ${char.name}.`)}
                          className="text-xs text-[#C5A059] hover:underline font-semibold flex items-center gap-1"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Estudar com IA
                        </button>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* PLACES TAB */}
        {activeTab === 'places' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">Geografia & Lugares Bíblicos</h2>
                <p className="text-xs text-slate-400">Localizações modernas, relevância arqueológica e eventos</p>
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={placeFilter}
                  onChange={(e) => setPlaceFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#C5A059]"
                >
                  <option value="all">Todos os Tipos</option>
                  <option value="city">Cidades</option>
                  <option value="village">Aldeias / Vilas</option>
                  <option value="mountain">Montanhas</option>
                  <option value="region">Regiões</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {places
                .filter((p) => placeFilter === 'all' || p.place_type === placeFilter)
                .map((place) => (
                  <div
                    key={place.id}
                    className="p-5 rounded-2xl bg-[#0B1020] border border-slate-800/90 hover:border-blue-500/50 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-base font-bold text-white">{place.name}</h3>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase font-semibold">
                          {place.place_type}
                        </span>
                      </div>

                      {place.modern_location && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
                          <Compass className="w-3.5 h-3.5 text-[#C5A059]" />
                          <span>{place.modern_location}</span>
                        </div>
                      )}

                      <p className="text-xs text-slate-300 leading-relaxed mb-4">{place.description}</p>

                      {place.archaeological_status && (
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800/90 text-[10px] text-emerald-400 font-medium mb-3">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Status: {place.archaeological_status.replace('_', ' ')}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 mt-2">
                      <button
                        onClick={() => openEntityModal(place, 'place')}
                        className="text-xs text-slate-300 hover:text-white font-semibold flex items-center gap-1"
                      >
                        Ver Grafo & Conexões
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      {onAskAI && (
                        <button
                          onClick={() => onAskAI(`Qual a importância geográfica, histórica e teológica de ${place.name}?`)}
                          className="text-xs text-[#C5A059] hover:underline font-semibold flex items-center gap-1"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Perguntar à IA
                        </button>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TIMELINE & PERIODS TAB */}
        {activeTab === 'timeline' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white">Grandes Eras e Períodos Históricos</h2>
              <p className="text-xs text-slate-400">Contexto geopolítico, impérios dominantes e personagens-chave</p>
            </div>

            <div className="relative border-l-2 border-[#C5A059]/40 ml-4 pl-6 space-y-8">
              {periods.map((period) => (
                <div key={period.id} className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#C5A059] border-4 border-[#070B19]" />
                  <div className="p-5 rounded-2xl bg-[#0B1020] border border-slate-800 hover:border-slate-700 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="text-base font-bold text-white">{period.name}</h3>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#C5A059]/20 text-[#C5A059] font-mono font-bold">
                        {period.approximate_start} a {period.approximate_end}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed mb-4">{period.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 mb-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-500 block">Império Dominante:</span>
                        <span className="text-slate-300 font-medium">{period.dominant_empire || 'Local / Cananeu'}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-500 block">Figuras Notáveis:</span>
                        <span className="text-slate-300 font-medium">{period.key_figures?.join(', ') || '-'}</span>
                      </div>
                    </div>

                    {onAskAI && (
                      <button
                        onClick={() => onAskAI(`Explique detalhadamente o contexto bíblico e histórico do ${period.name}.`)}
                        className="text-xs text-[#C5A059] hover:underline font-semibold flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Estudar este período com a IA
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* JEWISH CONTEXT & FESTIVALS TAB */}
        {activeTab === 'jewish_context' && (
          <div className="space-y-10">
            {/* Second Temple Groups */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white">Grupos do Segundo Templo (Século I)</h2>
              <p className="text-xs text-slate-400">Fariseus, Saduceus, Essênios e Zelotes no ambiente dos Evangelhos</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {groups.map((grp) => (
                  <div key={grp.id} className="p-5 rounded-2xl bg-[#0B1020] border border-slate-800">
                    <h3 className="text-base font-bold text-white mb-2">{grp.name}</h3>
                    <p className="text-xs text-slate-300 mb-3">{grp.description}</p>
                    <div className="mb-3">
                      <span className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Crenças Principais:</span>
                      <ul className="list-disc list-inside text-xs text-slate-400 space-y-0.5">
                        {grp.beliefs.map((b, idx) => (
                          <li key={idx}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Biblical Festivals */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white">Festas Bíblicas e Cumprimento em Cristo</h2>
              <p className="text-xs text-slate-400">O ciclo de festas de Levítico 23 e a sua tipologia cristológica</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {festivals.map((fest) => (
                  <div key={fest.id} className="p-5 rounded-2xl bg-[#0B1020] border border-slate-800 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-base font-bold text-white">{fest.name}</h3>
                        <span className="text-xs font-serif text-[#C5A059] font-bold">{fest.hebrew_name}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-mono mb-3">{fest.calendar_position}</p>
                      <p className="text-xs text-slate-300 leading-relaxed mb-4">{fest.description}</p>

                      {fest.christological_fulfillment && (
                        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 mb-3">
                          <span className="text-[10px] font-bold uppercase text-[#C5A059] block mb-1">
                            Cumprimento em Cristo:
                          </span>
                          <p className="text-xs text-slate-200">{fest.christological_fulfillment}</p>
                        </div>
                      )}
                    </div>

                    {onAskAI && (
                      <button
                        onClick={() => onAskAI(`Explique a festa de ${fest.name} (${fest.transliteration}), seus rituais no Templo e cumprimento no Novo Testamento.`)}
                        className="text-xs text-[#C5A059] hover:underline font-semibold flex items-center gap-1.5 pt-2 border-t border-slate-800"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Estudo Tipológico com IA
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* THEOLOGY & DOCTRINES TAB */}
        {activeTab === 'theology' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white">Doutrinas e Conceitos Teológicos</h2>
              <p className="text-xs text-slate-400">Desenvolvimento bíblico do Antigo ao Novo Testamento</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {theology.map((concept) => (
                <div key={concept.id} className="p-5 rounded-2xl bg-[#0B1020] border border-slate-800">
                  <h3 className="text-base font-bold text-white mb-2">{concept.name}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{concept.definition}</p>

                  <div className="space-y-2.5 text-xs bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80 mb-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#C5A059] block">No Antigo Testamento:</span>
                      <p className="text-slate-300">{concept.old_testament_context}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase text-emerald-400 block">No Novo Testamento:</span>
                      <p className="text-slate-300">{concept.new_testament_context}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[10px] text-slate-400">
                      Refs: {concept.major_references?.slice(0, 2).join(', ')}
                    </span>
                    {onAskAI && (
                      <button
                        onClick={() => onAskAI(`Faça uma dissertação bíblica e exegética sobre o tema: ${concept.name}.`)}
                        className="text-xs text-[#C5A059] hover:underline font-semibold flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Aprofundar
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ORIGINAL LANGUAGES (LEXICON) TAB */}
        {activeTab === 'lexicon' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">Léxico Bíblico (Hebraico & Grego Koiné)</h2>
                <p className="text-xs text-slate-400">Números Strong, etimologia e significado em contexto</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLexiconLang('all')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    lexiconLang === 'all' ? 'bg-[#C5A059] text-[#070B19]' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setLexiconLang('hebrew')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    lexiconLang === 'hebrew' ? 'bg-[#C5A059] text-[#070B19]' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  Hebraico
                </button>
                <button
                  onClick={() => setLexiconLang('greek')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    lexiconLang === 'greek' ? 'bg-[#C5A059] text-[#070B19]' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  Grego
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {lexicon
                .filter((term) => lexiconLang === 'all' || term.language === lexiconLang)
                .map((term) => (
                  <div key={term.id} className="p-5 rounded-2xl bg-[#0B1020] border border-slate-800 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl font-serif text-[#C5A059]">{term.term}</span>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          {term.strong_number}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm font-bold text-white">{term.transliteration}</span>
                        <span className="text-[10px] text-slate-500">({term.part_of_speech})</span>
                      </div>
                      <p className="text-xs text-slate-200 font-medium mb-3">
                        Significado: <span className="text-[#C5A059]">{term.basic_meaning}</span>
                      </p>
                      {term.theological_notes && (
                        <p className="text-xs text-slate-400 leading-relaxed mb-4">{term.theological_notes}</p>
                      )}
                    </div>

                    {onAskAI && (
                      <button
                        onClick={() => onAskAI(`Faça uma análise filológica e teológica detalhada da palavra ${term.transliteration} (${term.term} - ${term.strong_number}).`)}
                        className="text-xs text-[#C5A059] hover:underline font-semibold flex items-center gap-1.5 pt-2 border-t border-slate-800"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Análise Lexical com IA
                      </button>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* DETAIL & GRAPH MODAL */}
      {selectedEntity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0B1020] border border-slate-800 rounded-3xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059]">
                  {selectedEntity._type}
                </span>
                <h2 className="text-2xl font-bold text-white">{selectedEntity.name}</h2>
              </div>
              <button
                onClick={closeEntityModal}
                className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/80"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">{selectedEntity.description}</p>

            {/* Knowledge Graph Connections */}
            {entityGraph && entityGraph.edges && entityGraph.edges.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#C5A059]" />
                  Conexões no Grafo Bíblico
                </h3>
                <div className="space-y-2">
                  {entityGraph.edges.map((edge: any) => (
                    <div
                      key={edge.id}
                      className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">{selectedEntity.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-[#C5A059]/20 text-[#C5A059] font-mono">
                          {edge.relationship}
                        </span>
                        <span className="text-slate-400">{edge.description || edge.target}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={closeEntityModal}
                className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-700"
              >
                Fechar
              </button>
              {onAskAI && (
                <button
                  onClick={() => {
                    const name = selectedEntity.name;
                    closeEntityModal();
                    onAskAI(`Gere um dossiê exegético e histórico completo sobre ${name}.`);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#C5A059] text-xs font-bold text-[#070B19] hover:bg-[#D8B46C] flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Perguntar à IA
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
