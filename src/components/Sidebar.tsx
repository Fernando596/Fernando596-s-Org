import React from 'react';
import {
  Home,
  BookOpen,
  Sparkles,
  GraduationCap,
  Users,
  MapPin,
  Clock,
  Tent,
  Landmark,
  Library,
  Scroll,
  Layers,
  CheckCircle2,
  Heart,
  FileText,
  User,
  Crown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  favoritesCount?: number;
  notesCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  isCollapsed,
  onToggleCollapse,
  favoritesCount = 0,
  notesCount = 0,
}) => {
  const navSections = [
    {
      title: 'Principal',
      items: [
        { id: 'dashboard', label: 'Início', icon: Home, badge: '' },
        { id: 'bible', label: 'Bíblia Sagrada', icon: BookOpen, badge: '66 livros' },
        { id: 'library', label: 'Biblioteca & Estudos', icon: Scroll, badge: 'Editorial' },
        { id: 'ai-chat', label: 'IA Bíblica', icon: Sparkles, badge: 'Gemini 2.5', highlight: true },
        { id: 'studies', label: 'Gerador de Estudos', icon: GraduationCap, badge: '' },
      ],
    },
    {
      title: 'Contexto & História',
      items: [
        { id: 'knowledge', label: 'Enciclopédia & Grafo', icon: Library, badge: 'RAG 7-Tiers', highlight: true },
        { id: 'characters', label: 'Personagens', icon: Users, badge: '' },
        { id: 'maps', label: 'Mapas & Geografia', icon: MapPin, badge: '' },
        { id: 'timeline', label: 'Linha do Tempo', icon: Clock, badge: '' },
        { id: 'tabernacle', label: 'O Tabernáculo', icon: Tent, badge: 'Interativo' },
        { id: 'temple', label: 'Os Três Templos', icon: Landmark, badge: 'Estudo' },
      ],
    },
    {
      title: 'Meu Aprendizado',
      items: [
        { id: 'quiz', label: 'Quiz Bíblico', icon: CheckCircle2, badge: '' },
        { id: 'favorites', label: 'Favoritos', icon: Heart, badge: favoritesCount > 0 ? String(favoritesCount) : '' },
        { id: 'notes', label: 'Anotações', icon: FileText, badge: notesCount > 0 ? String(notesCount) : '' },
      ],
    },
    {
      title: 'Sistema',
      items: [
        { id: 'admin-cms', label: 'CMS & Editorial', icon: Layers, badge: 'CMS Pro', highlight: true },
        { id: 'profile', label: 'Perfil & Ajustes', icon: User, badge: '' },
        { id: 'pricing', label: 'Assinatura PRO', icon: Crown, badge: 'PRO', isPro: true },
      ],
    },
  ];

  const mobileNavItems = [
    { id: 'dashboard', label: 'Início', icon: Home },
    { id: 'bible', label: 'Bíblia', icon: BookOpen },
    { id: 'ai-chat', label: 'IA', icon: Sparkles, isHighlight: true },
    { id: 'studies', label: 'Estudos', icon: GraduationCap },
    { id: 'maps', label: 'Mapas', icon: MapPin },
    { id: 'characters', label: 'Personagens', icon: Users },
  ];

  return (
    <>
      {/* Desktop Sidebar with Sophisticated Dark Styling */}
      <aside
        id="desktop-app-sidebar"
        className={`hidden md:flex flex-col border-r border-slate-800/80 bg-[#050812] transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="flex flex-1 flex-col overflow-y-auto px-3 py-4">
          {navSections.map((section, sIdx) => (
            <div key={section.title} className={`${sIdx > 0 ? 'mt-6' : ''}`}>
              {!isCollapsed && (
                <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-[#C5A059]/70">
                  {section.title}
                </p>
              )}
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`sidebar-nav-${item.id}`}
                      onClick={() => onNavigate(item.id)}
                      title={isCollapsed ? item.label : undefined}
                      className={`group flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#0F172A] border border-[#C5A059]/40 text-[#F3E8CB] font-semibold shadow-md shadow-black/40'
                          : 'text-slate-300 hover:bg-[#0F172A]/70 hover:text-white border border-transparent'
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 shrink-0 transition ${
                          isActive
                            ? 'text-[#C5A059]'
                            : item.highlight
                            ? 'text-[#C5A059] group-hover:text-[#E5C378]'
                            : 'text-slate-400 group-hover:text-slate-200'
                        } ${isCollapsed ? 'mx-auto' : 'mr-3'}`}
                      />
                      {!isCollapsed && (
                        <div className="flex flex-1 items-center justify-between">
                          <span className="truncate">{item.label}</span>
                          {item.badge && (
                            <span
                              className={`ml-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                item.isPro
                                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#0A0F1E] font-black'
                                  : item.highlight
                                  ? 'bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#E5C378]'
                                  : 'bg-slate-800 text-slate-300 border border-slate-700/60'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Collapse toggle button */}
        <div className="border-t border-slate-800/80 p-3">
          <button
            id="sidebar-collapse-toggle-btn"
            onClick={onToggleCollapse}
            className="flex w-full items-center justify-center rounded-xl p-2 text-slate-400 hover:bg-[#0F172A] hover:text-slate-200 transition"
            title={isCollapsed ? 'Expandir barra lateral' : 'Recolher barra lateral'}
          >
            {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            {!isCollapsed && <span className="ml-2 text-xs font-semibold">Recolher Menu</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        id="mobile-app-bottom-nav"
        className="fixed bottom-0 left-0 right-0 z-40 flex h-16 items-center justify-around border-t border-slate-800 bg-[#050812]/95 px-2 backdrop-blur-md md:hidden"
      >
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              id={`mobile-nav-${item.id}`}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center space-y-1 px-2 py-1 text-xs transition ${
                isActive
                  ? 'font-bold text-[#C5A059]'
                  : 'font-medium text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.isHighlight ? (
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C5A059] text-slate-950 shadow-sm shadow-[#C5A059]/30">
                  <Icon className="h-4 w-4" />
                </div>
              ) : (
                <Icon className={`h-5 w-5 ${isActive ? 'text-[#C5A059]' : ''}`} />
              )}
              <span className="text-[10px]">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
