import React, { useState } from 'react';
import {
  Tent,
  Landmark,
  Sparkles,
  Layers,
  Info,
  BookOpen,
  ArrowRight,
  Shield,
  Sun,
  Flame,
  CheckCircle,
} from 'lucide-react';
import { TABERNACLE_ELEMENTS } from '../data/tabernacleData';
import { TEMPLE_COMPARISON } from '../data/templeData';
import { TabernacleElement, TempleInfo, TabernacleZone } from '../types';

interface TabernacleViewProps {
  onAskAI: (prompt: string) => void;
  defaultTab?: 'tabernacle' | 'temple';
}

export const TabernacleView: React.FC<TabernacleViewProps> = ({
  onAskAI,
  defaultTab = 'tabernacle',
}) => {
  const [activeTab, setActiveTab] = useState<'tabernacle' | 'temple'>(defaultTab);
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedElement, setSelectedElement] = useState<TabernacleElement>(TABERNACLE_ELEMENTS[0]);
  const [selectedTemple, setSelectedTemple] = useState<TempleInfo>(TEMPLE_COMPARISON[0]);

  const zones: { id: string; label: string }[] = [
    { id: 'all', label: 'Todas as Áreas' },
    { id: 'atrio', label: '1. O Átrio Externo' },
    { id: 'santo', label: '2. O Lugar Santo' },
    { id: 'santissimo', label: '3. O Santo dos Santos (Santíssimo)' },
  ];

  const filteredElements = TABERNACLE_ELEMENTS.filter(
    (el) => selectedZone === 'all' || el.zone === selectedZone
  );

  return (
    <div id="tabernacle-view-container" className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#E5C378]">
              {activeTab === 'tabernacle' ? <Tent className="h-5 w-5" /> : <Landmark className="h-5 w-5" />}
            </div>
            <h1 className="text-2xl font-cinzel font-bold tracking-tight text-white">
              {activeTab === 'tabernacle'
                ? 'O Tabernáculo no Deserto & Simbologia de Cristo'
                : 'Os Três Templos Sagrados de Jerusalém'}
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-400">
            {activeTab === 'tabernacle'
              ? 'Explore a planta sagrada, utensílios de ouro e bronze e as tipologias messiânicas perfeitas reveladas a Moisés.'
              : 'Estude o Primeiro Templo de Salomão, a reconstrução humilde de Zorobabel e a monumental expansão de Herodes.'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex rounded-xl border border-slate-800 bg-[#0A0F1E] p-1 text-xs shrink-0">
          <button
            onClick={() => setActiveTab('tabernacle')}
            className={`flex items-center space-x-1.5 rounded-lg px-3.5 py-2 font-bold transition ${
              activeTab === 'tabernacle'
                ? 'bg-[#C5A059] text-slate-950 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Tent className="h-4 w-4" />
            <span>O Tabernáculo</span>
          </button>
          <button
            onClick={() => setActiveTab('temple')}
            className={`flex items-center space-x-1.5 rounded-lg px-3.5 py-2 font-bold transition ${
              activeTab === 'temple'
                ? 'bg-[#C5A059] text-slate-950 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Landmark className="h-4 w-4" />
            <span>Os 3 Templos</span>
          </button>
        </div>
      </div>

      {activeTab === 'tabernacle' ? (
        <>
          {/* Zone Selector */}
          <div className="flex space-x-2 overflow-x-auto pb-1 text-xs">
            {zones.map((z) => (
              <button
                key={z.id}
                onClick={() => setSelectedZone(z.id)}
                className={`shrink-0 rounded-xl px-4 py-2 font-medium transition ${
                  selectedZone === z.id
                    ? 'bg-[#C5A059] text-slate-950 font-bold shadow-xs'
                    : 'border border-slate-800 bg-[#0F172A] text-slate-400 hover:text-slate-200'
                }`}
              >
                {z.label}
              </button>
            ))}
          </div>

          {/* Grid Layout: Visual Canvas / Items List + Deep Detail Panel */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left list of Utensils & Schematic */}
            <div className="space-y-4 lg:col-span-6">
              {/* Schematic Blueprint Layout */}
              <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-5 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                    Planta Arquitetônica do Santuário Móvel
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">Êxodo 25–40</span>
                </div>

                {/* Interactive Schematic Diagram */}
                <div className="relative mt-4 flex h-64 w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800 bg-[#050812] p-3">
                  {/* Outer Court Border */}
                  <div className="relative flex h-full w-full items-center justify-between rounded-lg border-2 border-dashed border-amber-500/40 p-2">
                    {/* Atrio Zone (Left) */}
                    <div className="flex flex-1 flex-col items-center justify-around h-full border-r border-slate-800 pr-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        Átrio / Pátio
                      </span>
                      <div className="flex space-x-2">
                        {TABERNACLE_ELEMENTS.filter((e) => e.zone === 'atrio').map((el) => (
                          <button
                            key={el.id}
                            onClick={() => setSelectedElement(el)}
                            className={`rounded-lg p-2 text-center text-xs transition ${
                              selectedElement.id === el.id
                                ? 'border border-[#C5A059] bg-[#C5A059]/20 text-[#F3E8CB] font-bold ring-2 ring-[#C5A059]/30'
                                : 'border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <span className="block text-[10px] font-bold text-amber-400">Bronze</span>
                            <span className="text-[11px] line-clamp-1">{el.name.split(' ')[0]}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Holy Place (Lugar Santo) */}
                    <div className="flex flex-1 flex-col items-center justify-around h-full border-r border-slate-800 px-2 bg-amber-950/10">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]/70">
                        Lugar Santo
                      </span>
                      <div className="flex flex-col space-y-1.5">
                        {TABERNACLE_ELEMENTS.filter((e) => e.zone === 'santo').map((el) => (
                          <button
                            key={el.id}
                            onClick={() => setSelectedElement(el)}
                            className={`rounded-lg px-2 py-1 text-left text-xs transition ${
                              selectedElement.id === el.id
                                ? 'border border-[#C5A059] bg-[#C5A059]/20 text-[#F3E8CB] font-bold'
                                : 'border border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <span className="text-[10px] line-clamp-1">{el.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Holy of Holies (Santíssimo) */}
                    <div className="flex w-1/4 flex-col items-center justify-around h-full pl-2 bg-gradient-to-l from-amber-500/10 to-transparent">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5C378]">
                        Santíssimo
                      </span>
                      <div className="flex flex-col space-y-1.5 w-full">
                        {TABERNACLE_ELEMENTS.filter((e) => e.zone === 'santissimo').map((el) => (
                          <button
                            key={el.id}
                            onClick={() => setSelectedElement(el)}
                            className={`rounded-lg p-2 text-center text-xs transition ${
                              selectedElement.id === el.id
                                ? 'border-2 border-[#C5A059] bg-[#C5A059]/30 text-[#F3E8CB] font-bold shadow-lg shadow-[#C5A059]/20'
                                : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-[#C5A059]'
                            }`}
                          >
                            <span className="block text-[9px] font-bold text-[#E5C378]">Arca Sagrada</span>
                            <span className="text-[10px] font-bold text-white">Shekinah</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Elements List */}
              <div className="space-y-2.5">
                {filteredElements.map((elem) => {
                  const isSelected = selectedElement.id === elem.id;
                  return (
                    <div
                      key={elem.id}
                      onClick={() => setSelectedElement(elem)}
                      className={`cursor-pointer rounded-xl border p-4 transition ${
                        isSelected
                          ? 'border-[#C5A059] bg-[#0F172A] shadow-lg shadow-[#C5A059]/10'
                          : 'border-slate-800 bg-[#0A0F1E] hover:border-slate-700 hover:bg-[#131C31]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                              elem.zone === 'santissimo'
                                ? 'bg-purple-950/60 text-purple-300 border border-purple-800'
                                : elem.zone === 'santo'
                                ? 'bg-[#C5A059]/20 text-[#E5C378] border border-[#C5A059]/40'
                                : 'bg-amber-950/60 text-amber-300 border border-amber-800'
                            }`}
                          >
                            {elem.zone === 'santissimo'
                              ? 'Santo dos Santos'
                              : elem.zone === 'santo'
                              ? 'Lugar Santo'
                              : 'Átrio Exterior'}
                          </span>
                          <span className="font-serif text-xs text-[#C5A059]">
                            {elem.hebrewName}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-2 text-base font-cinzel font-bold text-white">
                        {elem.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                        {elem.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Detailed Analysis Panel */}
            <div className="flex flex-col rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl lg:col-span-6">
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E5C378]">
                      {selectedElement.zone.toUpperCase()}
                    </span>
                    <span className="font-serif text-xs text-[#C5A059]">
                      {selectedElement.hebrewName}
                    </span>
                  </div>
                  <h2 className="mt-2 text-2xl font-cinzel font-bold text-white">
                    {selectedElement.name}
                  </h2>
                </div>
              </div>

              <div className="mt-5 flex-1 space-y-4 overflow-y-auto pr-1">
                {/* Description & Function */}
                <div className="rounded-xl border border-slate-800/80 bg-[#0A0F1E] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                    Descrição & Função Sacerdotal
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {selectedElement.description}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-slate-400">
                    <strong>Finalidade:</strong> {selectedElement.function}
                  </p>
                </div>

                {/* Dimensions & Materials */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-800 bg-[#0A0F1E] p-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Dimensões Bíblicas
                    </span>
                    <p className="mt-1 text-xs text-slate-200">
                      {selectedElement.dimensions}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#0A0F1E] p-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Materiais Sagrados
                    </span>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {selectedElement.materials.map((mat, i) => (
                        <span
                          key={i}
                          className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Christological Typology / Symbolism */}
                <div className="rounded-xl border border-[#C5A059]/40 bg-[#0A0F1E] p-4 shadow-inner">
                  <div className="flex items-center space-x-1.5">
                    <Sparkles className="h-4 w-4 text-[#C5A059]" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#E5C378]">
                      Tipologia de Jesus Cristo & Cumprimento no Evangelho
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#F3E8CB]">
                    {selectedElement.christianInterpretations}
                  </p>
                </div>

                {/* Biblical References */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Passagens Bíblicas de Construção e Uso
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedElement.biblicalReferences.map((ref, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg border border-slate-800 bg-[#0A0F1E] px-2.5 py-1 text-xs font-semibold text-slate-300"
                      >
                        {ref}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() =>
                  onAskAI(
                    `Faça uma exegese teológica e tipológica detalhada sobre "${selectedElement.name}" (${selectedElement.hebrewName}) do Tabernáculo, abordando seus materiais (${selectedElement.materials.join(', ')}), dimensões, função no culto levítico e como aponta profeticamente para o sacrifício e sacerdócio eterno de Jesus Cristo em Hebreus.`
                  )
                }
                className="mt-5 flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-[#C5A059]/20 transition hover:brightness-110"
              >
                <Sparkles className="h-4 w-4" />
                <span>Exegese Teológica IA de {selectedElement.name}</span>
              </button>
            </div>
          </div>
        </>
      ) : (
        /* The Three Temples View */
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Temple Selector Cards */}
          <div className="space-y-4 lg:col-span-4">
            {TEMPLE_COMPARISON.map((temple) => {
              const isSelected = selectedTemple.id === temple.id;
              return (
                <div
                  key={temple.id}
                  onClick={() => setSelectedTemple(temple)}
                  className={`cursor-pointer rounded-2xl border p-5 transition ${
                    isSelected
                      ? 'border-[#C5A059] bg-[#0F172A] shadow-xl shadow-[#C5A059]/10'
                      : 'border-slate-800 bg-[#0A0F1E] hover:border-slate-700 hover:bg-[#131C31]'
                  }`}
                >
                  <span className="rounded bg-[#C5A059]/15 border border-[#C5A059]/30 px-2 py-0.5 text-[10px] font-bold text-[#E5C378]">
                    {temple.period}
                  </span>
                  <h3 className="mt-2 text-lg font-cinzel font-bold text-white">
                    {temple.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Edificado por: <strong>{temple.builder}</strong>
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2 text-xs text-slate-500">
                    <span>Dedicação: {temple.dedicationYear}</span>
                    <span className="text-[#C5A059] font-bold">Ver detalhes →</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Temple Deep Analysis */}
          <div className="flex flex-col rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl lg:col-span-8">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-mono text-[#C5A059]">
                {selectedTemple.period}
              </span>
              <h2 className="mt-1 text-2xl font-cinzel font-bold text-white">
                {selectedTemple.name}
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                <strong>Construtor:</strong> {selectedTemple.builder} • <strong>Dedicação:</strong> {selectedTemple.dedicationYear}
                {selectedTemple.destructionYear && ` • Destruição: ${selectedTemple.destructionYear}`}
              </p>
            </div>

            <div className="mt-5 flex-1 space-y-4 overflow-y-auto pr-1">
              <div className="rounded-xl border border-slate-800/80 bg-[#0A0F1E] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                  Descrição & Arquitetura Sagrada
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {selectedTemple.description}
                </p>
                <p className="mt-2 text-xs font-semibold text-slate-400">
                  <strong>Dimensões:</strong> {selectedTemple.dimensions}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Elementos Notáveis & Diferenciais
                </h3>
                <div className="mt-2 space-y-1.5">
                  {selectedTemple.keyFeatures.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-start space-x-2 rounded-xl border border-slate-800 bg-[#0A0F1E] p-2.5 text-xs text-slate-300"
                    >
                      <CheckCircle className="mt-0.5 h-3.5 w-3.5 text-[#C5A059] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Historical Events */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Acontecimentos Históricos Principais
                </h3>
                <div className="mt-2 space-y-1.5">
                  {selectedTemple.historicalEvents.map((evt, i) => (
                    <div
                      key={i}
                      className="flex items-start space-x-2 rounded-xl border border-slate-800 bg-[#0A0F1E] p-2.5 text-xs text-slate-400"
                    >
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#C5A059] shrink-0" />
                      <span>{evt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Theological Significance */}
              <div className="rounded-xl border border-[#C5A059]/40 bg-[#0A0F1E] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E5C378]">
                  Significado Teológico & Cumprimento no Novo Testamento
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F3E8CB]">
                  {selectedTemple.theologicalSignificance}
                </p>
              </div>
            </div>

            {/* Action */}
            <button
              onClick={() =>
                onAskAI(
                  `Faça uma comparação teológica e histórica profunda entre o Templo de Salomão, o Templo de Zorobabel e o Templo de Herodes, explicando como Jesus Cristo se declara o verdadeiro Templo (Jo 2:19-21) e como o crente se torna habitação do Espírito Santo.`
                )
              }
              className="mt-6 flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-[#C5A059]/20 transition hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              <span>Comparativo Teológico dos Templos IA</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
