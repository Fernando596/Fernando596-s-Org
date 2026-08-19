// /src/components/ai/AIModeSelector.tsx
// Specialized mode selector for 12 theological study modes

import React from 'react';
import {
  Zap,
  BookOpen,
  FileSearch,
  History,
  Landmark,
  ShieldCheck,
  Languages,
  Scroll,
  Pickaxe,
  Mic2,
  Heart,
  Video,
} from 'lucide-react';
import { AIStudyMode } from '../../ai/schemas/aiSchemas';

interface AIModeSelectorProps {
  selectedMode: AIStudyMode;
  onSelectMode: (mode: AIStudyMode) => void;
}

export const AI_MODES: Array<{
  id: AIStudyMode;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
}> = [
  { id: 'quick', name: 'Rápido', description: 'Resposta direta e objetiva', icon: Zap, accentColor: 'text-amber-600 bg-amber-50' },
  { id: 'study', name: 'Estudo', description: 'Estudo estruturado completo', icon: BookOpen, accentColor: 'text-indigo-600 bg-indigo-50' },
  { id: 'exegesis', name: 'Exegese', description: 'Análise textual e literária', icon: FileSearch, accentColor: 'text-blue-600 bg-blue-50' },
  { id: 'history', name: 'História', description: 'Geopolítica e impérios', icon: History, accentColor: 'text-teal-600 bg-teal-50' },
  { id: 'jewish', name: 'Judaico', description: 'Segundo Templo e costumes', icon: Landmark, accentColor: 'text-amber-700 bg-amber-50' },
  { id: 'theology', name: 'Teologia', description: 'Teologia bíblica e alianças', icon: ShieldCheck, accentColor: 'text-purple-600 bg-purple-50' },
  { id: 'greek', name: 'Grego Koiné', description: 'Vocabulário e gramática NT', icon: Languages, accentColor: 'text-emerald-600 bg-emerald-50' },
  { id: 'hebrew', name: 'Hebraico', description: 'Raízes e termos do AT', icon: Scroll, accentColor: 'text-orange-600 bg-orange-50' },
  { id: 'archaeology', name: 'Arqueologia', description: 'Evidências e artefatos', icon: Pickaxe, accentColor: 'text-stone-600 bg-stone-100' },
  { id: 'sermon', name: 'Sermão', description: 'Esboço homilético expositivo', icon: Mic2, accentColor: 'text-rose-600 bg-rose-50' },
  { id: 'devotional', name: 'Devocional', description: 'Meditação e oração diária', icon: Heart, accentColor: 'text-pink-600 bg-pink-50' },
  { id: 'youtube', name: 'Roteiro Vídeo', description: 'Scripts para YouTube/Shorts', icon: Video, accentColor: 'text-red-600 bg-red-50' },
];

export const AIModeSelector: React.FC<AIModeSelectorProps> = ({
  selectedMode,
  onSelectMode,
}) => {
  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Modo Especializado da IA:
        </span>
        <span className="text-xs text-indigo-600 font-medium">
          {AI_MODES.find((m) => m.id === selectedMode)?.name}
        </span>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {AI_MODES.map((mode) => {
          const Icon = mode.icon;
          const isSelected = selectedMode === mode.id;

          return (
            <button
              key={mode.id}
              onClick={() => onSelectMode(mode.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shrink-0 border ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : mode.accentColor.split(' ')[0]}`} />
              <span>{mode.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
