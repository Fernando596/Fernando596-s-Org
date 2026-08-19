import React, { useState } from 'react';
import {
  Clock,
  Calendar,
  Sparkles,
  BookOpen,
  Users,
  Layers,
  ChevronRight,
  Filter,
  CheckCircle,
} from 'lucide-react';
import { TIMELINE_PERIODS } from '../data/timelineData';
import { TimelinePeriod } from '../types';

interface TimelineViewProps {
  onAskAI: (prompt: string) => void;
  onNavigateToBible: (book: string, chapter: number) => void;
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  onAskAI,
  onNavigateToBible,
}) => {
  const [selectedEra, setSelectedEra] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<TimelinePeriod>(TIMELINE_PERIODS[0]);

  const eras = [
    { id: 'all', label: 'Todas as Eras' },
    { id: 'Antigo Testamento', label: 'Antigo Testamento' },
    { id: 'Intertestamentário', label: 'Intertestamentário' },
    { id: 'Novo Testamento', label: 'Novo Testamento' },
    { id: 'Igreja Primitiva', label: 'Igreja Primitiva' },
  ];

  const filteredPeriods = TIMELINE_PERIODS.filter((p) => {
    return selectedEra === 'all' || p.era === selectedEra;
  });

  return (
    <div id="timeline-view-container" className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#E5C378]">
              <Clock className="h-5 w-5" />
            </div>
            <h1 className="text-2xl font-cinzel font-bold tracking-tight text-white">
              Linha do Tempo Bíblica & Histórica
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-400">
            Conecte a narrativa bíblica da Criação até a Igreja Primitiva com os grandes impérios e períodos históricos.
          </p>
        </div>

        <button
          onClick={() =>
            onAskAI(
              `Apresente uma visão sinóptica e cronológica da redenção, demonstrando como todos os períodos da história bíblica apontam para Cristo.`
            )
          }
          className="flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-4 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-[#C5A059]/20 transition hover:brightness-110 shrink-0"
        >
          <Sparkles className="h-4 w-4" />
          <span>Panorama da Redenção IA</span>
        </button>
      </div>

      {/* Era Filter Buttons */}
      <div className="flex space-x-2 overflow-x-auto pb-1 text-xs">
        {eras.map((era) => (
          <button
            key={era.id}
            onClick={() => setSelectedEra(era.id)}
            className={`shrink-0 rounded-xl px-4 py-2 font-medium transition ${
              selectedEra === era.id
                ? 'bg-[#C5A059] text-slate-950 font-bold shadow-xs'
                : 'border border-slate-800 bg-[#0F172A] text-slate-400 hover:text-slate-200'
            }`}
          >
            {era.label}
          </button>
        ))}
      </div>

      {/* Main Grid: Chronological Ribbon / Cards + Detail Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Timeline Ribbon List */}
        <div className="space-y-3 lg:col-span-5">
          <div className="relative border-l-2 border-slate-800 pl-4 space-y-4">
            {filteredPeriods.map((period, index) => {
              const isSelected = selectedPeriod.id === period.id;
              return (
                <div key={period.id} className="relative">
                  {/* Timeline dot */}
                  <div
                    className={`absolute -left-[23px] top-4 h-3.5 w-3.5 rounded-full border-2 transition ${
                      isSelected
                        ? 'border-[#C5A059] bg-[#E5C378] ring-4 ring-[#C5A059]/20'
                        : 'border-slate-700 bg-slate-900'
                    }`}
                  />

                  {/* Card */}
                  <div
                    id={`timeline-card-${period.id}`}
                    onClick={() => setSelectedPeriod(period)}
                    className={`cursor-pointer rounded-xl border p-4 transition ${
                      isSelected
                        ? 'border-[#C5A059] bg-[#0F172A] shadow-lg shadow-[#C5A059]/10'
                        : 'border-slate-800 bg-[#0A0F1E] hover:border-slate-700 hover:bg-[#131C31]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-[#C5A059]/15 border border-[#C5A059]/30 px-2 py-0.5 text-[10px] font-bold text-[#E5C378]">
                        {period.era}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {period.range}
                      </span>
                    </div>

                    <h3 className="mt-2 text-base font-cinzel font-bold text-white">
                      {period.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                      {period.summary}
                    </p>

                    <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-2 text-[11px] text-slate-500">
                      <span>{period.keyFigures.length} figuras principais</span>
                      <span className="flex items-center text-[#C5A059] font-medium">
                        Ver detalhes <ChevronRight className="h-3 w-3 ml-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Period Full View */}
        <div className="flex flex-col rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl lg:col-span-7">
          <div className="flex items-start justify-between border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 px-2.5 py-0.5 text-xs font-bold text-[#E5C378]">
                  {selectedPeriod.era}
                </span>
                <span className="flex items-center space-x-1 text-xs font-mono text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span>{selectedPeriod.range}</span>
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-cinzel font-bold text-white">
                {selectedPeriod.title}
              </h2>
            </div>
          </div>

          <div className="mt-5 flex-1 space-y-5 overflow-y-auto pr-1">
            {/* Summary */}
            <div className="rounded-xl border border-slate-800/80 bg-[#0A0F1E] p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                Visão Geral do Período
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {selectedPeriod.summary}
              </p>
            </div>

            {/* Historical Context */}
            {selectedPeriod.historicalContext && (
              <div className="rounded-xl border border-slate-800/80 bg-[#0A0F1E] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Cenário Histórico & Geopolítico
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {selectedPeriod.historicalContext}
                </p>
              </div>
            )}

            {/* Main Events */}
            {selectedPeriod.mainEvents && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Marcos & Acontecimentos Fundamentais
                </h3>
                <div className="mt-2.5 space-y-2">
                  {selectedPeriod.mainEvents.map((evt, idx) => (
                    <div
                      key={idx}
                      className="flex items-start space-x-2.5 rounded-xl border border-slate-800 bg-[#0A0F1E] p-3 text-xs text-slate-300"
                    >
                      <CheckCircle className="mt-0.5 h-4 w-4 text-[#C5A059] shrink-0" />
                      <span>{evt}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Figures */}
            {selectedPeriod.keyFigures && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Personagens Proeminentes
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedPeriod.keyFigures.map((fig, idx) => (
                    <button
                      key={idx}
                      onClick={() =>
                        onAskAI(
                          `Descreva o papel biográfico, ministerial e teológico de ${fig} no período de ${selectedPeriod.title}.`
                        )
                      }
                      className="flex items-center space-x-1.5 rounded-lg border border-slate-700 bg-[#0A0F1E] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#C5A059] hover:text-[#E5C378] transition"
                    >
                      <Users className="h-3.5 w-3.5 text-[#C5A059]" />
                      <span>{fig}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Biblical Books */}
            {selectedPeriod.biblicalBooks && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Livros Bíblicos Relacionados
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedPeriod.biblicalBooks.map((bk, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-300"
                    >
                      {bk}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Theological Theme */}
            {selectedPeriod.theologicalTheme && (
              <div className="rounded-xl border border-[#C5A059]/30 bg-[#0A0F1E] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E5C378]">
                  Ênfase Teológica & Propósito Redentivo
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F3E8CB]">
                  {selectedPeriod.theologicalTheme}
                </p>
              </div>
            )}
          </div>

          {/* Action Footer */}
          <button
            onClick={() =>
              onAskAI(
                `Faça uma aula exegética e histórica detalhada sobre a era "${selectedPeriod.title}" (${selectedPeriod.range}), detalhando as profecias, arqueologia e como os eventos desse período culminam no plano redentor.`
              )
            }
            className="mt-6 flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-[#C5A059]/20 transition hover:brightness-110"
          >
            <Sparkles className="h-4 w-4" />
            <span>Gerar Estudo Aprofundado deste Período</span>
          </button>
        </div>
      </div>
    </div>
  );
};
