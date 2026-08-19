import React, { useState } from 'react';
import {
  MapPin,
  Search,
  Compass,
  BookOpen,
  Landmark,
  Layers,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Info,
} from 'lucide-react';
import { BIBLICAL_PLACES } from '../data/placesData';
import { BiblicalPlace, PlaceCategory } from '../types';

interface MapsViewProps {
  onAskAI: (prompt: string) => void;
  onNavigateToBible: (book: string, chapter: number) => void;
}

export const MapsView: React.FC<MapsViewProps> = ({
  onAskAI,
  onNavigateToBible,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPlace, setSelectedPlace] = useState<BiblicalPlace>(BIBLICAL_PLACES[0]);
  const [mapMode, setMapMode] = useState<'interactive' | 'satellite'>('interactive');

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: 'Todos os Locais' },
    { id: 'Israel', label: 'Terra de Israel' },
    { id: 'Jerusalém', label: 'Jerusalém & Arredores' },
    { id: 'Galileia', label: 'Galileia' },
    { id: 'Judeia', label: 'Judeia & Samaria' },
    { id: 'Êxodo e Deserto', label: 'Êxodo & Sinai' },
    { id: 'Impérios e Exílio', label: 'Impérios & Mesopotâmia' },
    { id: 'Viagens de Paulo', label: 'Viagens de Paulo' },
  ];

  const filteredPlaces = BIBLICAL_PLACES.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      place.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (place.ancientName && place.ancientName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      place.region.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || place.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div id="maps-view-container" className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#E5C378]">
              <Compass className="h-5 w-5" />
            </div>
            <h1 className="text-2xl font-cinzel font-bold tracking-tight text-white">
              Atlas & Geografia Bíblica Interativa
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-400">
            Explore a topografia, cidades antigas, rotas históricas e os cenários onde os eventos sagrados ocorreram.
          </p>
        </div>

        <button
          onClick={() =>
            onAskAI(
              `Faça uma síntese geográfica detalhada da Terra de Israel no 1º século, descrevendo as rotas de Jerusalém à Galileia, o clima, vales e o Mar Morto.`
            )
          }
          className="flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-4 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-[#C5A059]/20 transition hover:brightness-110 shrink-0"
        >
          <Sparkles className="h-4 w-4" />
          <span>Panorama Geográfico IA</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por cidade, monte, rio ou região..."
            className="w-full rounded-xl border border-slate-800 bg-[#0F172A] py-2.5 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-500 focus:border-[#C5A059] focus:outline-hidden"
          />
        </div>

        {/* Category Pills */}
        <div className="flex space-x-2 overflow-x-auto pb-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 rounded-xl px-3 py-1.5 font-medium transition ${
                selectedCategory === cat.id
                  ? 'bg-[#C5A059] text-slate-950 font-bold shadow-xs'
                  : 'border border-slate-800 bg-[#0F172A] text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Map Canvas + Details Sidebar */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Map Canvas Card */}
        <div className="flex flex-col rounded-2xl border border-slate-800 bg-[#0F172A] p-5 shadow-xl lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Layers className="h-4 w-4 text-[#C5A059]" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Cartografia da Terra Santa
              </span>
            </div>
            <div className="flex rounded-lg border border-slate-800 bg-[#0A0F1E] p-0.5 text-[11px]">
              <button
                onClick={() => setMapMode('interactive')}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  mapMode === 'interactive'
                    ? 'bg-[#C5A059] text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Topográfico
              </button>
              <button
                onClick={() => setMapMode('satellite')}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  mapMode === 'satellite'
                    ? 'bg-[#C5A059] text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Esquemático
              </button>
            </div>
          </div>

          {/* Interactive Map Visualizer */}
          <div className="relative mt-4 flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-800/80 bg-[#050812]">
            {/* Ancient parchment grid effect */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `radial-gradient(#C5A059 1px, transparent 1px)`,
                backgroundSize: '24px 24px',
              }}
            />

            {/* Stylized Mediterranean Sea */}
            <div className="absolute top-0 bottom-0 left-0 w-1/3 bg-blue-950/20 border-r border-blue-900/30 flex items-center justify-center">
              <span className="font-cinzel text-xs font-bold text-blue-400/40 rotate-90 tracking-widest uppercase">
                Mar Grande (Mediterrâneo)
              </span>
            </div>

            {/* Sea of Galilee */}
            <div className="absolute top-[28%] right-[32%] h-12 w-8 rounded-full border border-blue-500/40 bg-blue-950/40 flex items-center justify-center">
              <span className="text-[8px] font-bold text-blue-300">Galileia</span>
            </div>

            {/* Jordan River */}
            <div className="absolute top-[38%] right-[35%] h-24 w-1 bg-gradient-to-b from-blue-500/40 to-blue-600/40" />

            {/* Dead Sea */}
            <div className="absolute top-[60%] right-[32%] h-20 w-8 rounded-2xl border border-blue-500/40 bg-blue-950/50 flex items-center justify-center">
              <span className="text-[8px] font-bold text-blue-300">Mar Salgado</span>
            </div>

            {/* Location Pins */}
            {filteredPlaces.map((place) => {
              const isSelected = selectedPlace.id === place.id;
              const xPos = place.coordinates?.x || 50;
              const yPos = place.coordinates?.y || 50;

              return (
                <button
                  key={place.id}
                  id={`pin-${place.id}`}
                  onClick={() => setSelectedPlace(place)}
                  style={{ left: `${xPos}%`, top: `${yPos}%` }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 hover:scale-125 z-10`}
                  title={place.name}
                >
                  <div
                    className={`flex items-center space-x-1 rounded-full px-2 py-1 shadow-lg transition ${
                      isSelected
                        ? 'bg-[#C5A059] text-slate-950 scale-110 ring-4 ring-[#C5A059]/30'
                        : 'bg-slate-900/90 text-slate-300 border border-slate-700 hover:border-[#C5A059]'
                    }`}
                  >
                    <MapPin
                      className={`h-3 w-3 ${
                        isSelected ? 'text-slate-950' : 'text-[#C5A059]'
                      }`}
                    />
                    <span className="text-[10px] font-bold whitespace-nowrap">
                      {place.name}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Legend Badge */}
            <div className="absolute bottom-3 left-3 rounded-lg border border-slate-800 bg-[#0A0F1E]/90 px-3 py-1.5 text-[10px] text-slate-400 backdrop-blur-xs">
              <span className="font-bold text-[#E5C378]">Dica:</span> Clique nos marcadores para ver o contexto e eventos bíblicos associados.
            </div>
          </div>

          {/* Quick List of Places */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {filteredPlaces.slice(0, 8).map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPlace(p)}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs transition ${
                  selectedPlace.id === p.id
                    ? 'border border-[#C5A059] bg-[#C5A059]/15 text-[#F3E8CB] font-bold'
                    : 'border border-slate-800 bg-[#0A0F1E] text-slate-400 hover:text-slate-200'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Place Details Card */}
        <div className="flex flex-col rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl lg:col-span-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-2">
                <span className="rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E5C378]">
                  {selectedPlace.category}
                </span>
                <span className="text-xs text-slate-400">
                  {selectedPlace.region}
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-cinzel font-bold text-white">
                {selectedPlace.name}
              </h2>
              {selectedPlace.ancientName && (
                <p className="font-serif text-xs text-[#C5A059]">
                  Nome antigo: {selectedPlace.ancientName}
                </p>
              )}
            </div>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A0F1E] border border-slate-800 text-[#C5A059]">
              <MapPin className="h-5 w-5" />
            </div>
          </div>

          {/* Location Today */}
          <div className="mt-3 flex items-center space-x-1.5 text-xs text-slate-400">
            <Info className="h-3.5 w-3.5 text-slate-500 shrink-0" />
            <span>Localização atual: <strong className="text-slate-300">{selectedPlace.modernLocation}</strong></span>
          </div>

          {/* Scrollable details */}
          <div className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1">
            <div className="rounded-xl border border-slate-800/80 bg-[#0A0F1E] p-3.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                Descrição Geográfica & Histórica
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {selectedPlace.description}
              </p>
            </div>

            {selectedPlace.historicalContext && (
              <div className="rounded-xl border border-slate-800/80 bg-[#0A0F1E] p-3.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Contexto Estratégico & Arqueológico
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {selectedPlace.historicalContext}
                </p>
              </div>
            )}

            {/* Associated Events */}
            {selectedPlace.associatedEvents && selectedPlace.associatedEvents.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Principais Acontecimentos Bíblicos
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                  {selectedPlace.associatedEvents.map((evt, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#C5A059] shrink-0" />
                      <span>{evt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Theological Significance */}
            {selectedPlace.significance && (
              <div className="rounded-xl border border-[#C5A059]/30 bg-[#0A0F1E] p-3.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E5C378]">
                  Significado Teológico
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F3E8CB]">
                  {selectedPlace.significance}
                </p>
              </div>
            )}

            {/* Scripture References */}
            {selectedPlace.biblicalReferences && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Referências Bíblicas Principais
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedPlace.biblicalReferences.map((ref, idx) => (
                    <button
                      key={idx}
                      onClick={() =>
                        onAskAI(`Explique a importância do local "${selectedPlace.name}" no texto bíblico ${ref}.`)
                      }
                      className="rounded-lg border border-slate-700 bg-[#0A0F1E] px-2.5 py-1 text-xs font-medium text-slate-300 hover:border-[#C5A059] hover:text-[#E5C378] transition"
                    >
                      {ref}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Button */}
          <button
            onClick={() =>
              onAskAI(
                `Faça um estudo arqueológico, exegético e geográfico completo do local bíblico "${selectedPlace.name}" (${selectedPlace.ancientName || ''}), explicando suas montanhas, rotas, eventos históricos e implicações espirituais.`
              )
            }
            className="mt-5 flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-[#C5A059]/20 transition hover:brightness-110"
          >
            <Sparkles className="h-4 w-4" />
            <span>Consultar IA sobre {selectedPlace.name}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
