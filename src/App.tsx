import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { OnboardingModal } from './components/OnboardingModal';
import { PricingModal } from './components/PricingModal';
import { VerseDetailModal } from './components/VerseDetailModal';
import { QuickActionModal } from './components/QuickActionModal';
import { AuthModal } from './components/AuthModal';

// Views
import { DashboardView } from './views/DashboardView';
import { BibleReaderView } from './views/BibleReaderView';
import { AIChatView } from './views/AIChatView';
import { StudyGeneratorView } from './views/StudyGeneratorView';
import { CharactersView } from './views/CharactersView';
import { MapsView } from './views/MapsView';
import { TimelineView } from './views/TimelineView';
import { TabernacleView } from './views/TabernacleView';
import { QuizView } from './views/QuizView';
import { FavoritesNotesView } from './views/FavoritesNotesView';
import { ProfileView } from './views/ProfileView';
import { KnowledgeExplorerView } from './views/KnowledgeExplorerView';
import { AdminCMSView } from './views/AdminCMSView';
import { ContentReaderView } from './views/ContentReaderView';

// Hooks & Services
import { useAuth } from './hooks/useAuth';
import { useUsage } from './hooks/useUsage';
import { useFavorites } from './hooks/useFavorites';
import { useNotes } from './hooks/useNotes';
import { useReadingProgress } from './hooks/useReadingProgress';
import { useStudies } from './hooks/useStudies';
import { LocalStorageService } from './services/storage';
import {
  UserProfile,
  ReadingProgress,
  UserNote,
  FavoriteItem,
  StudyLevel,
  BibleVerse,
  GeneratedStudy,
} from './types';

export default function App() {
  // Authentication & Profile Hook (Supabase + Local fallback)
  const { user, profile: authProfile, updateProfile: updateAuthProfile, signIn, signUp, signOut } = useAuth();
  const { limits: aiLimits, consume: consumeAIUsage, refreshUsage } = useUsage(user?.id);

  // Navigation & Layout State
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [globalSearchTerm, setGlobalSearchTerm] = useState<string>('');

  // Modals & Context State
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isPricingOpen, setIsPricingOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

  const [selectedVerseDetail, setSelectedVerseDetail] = useState<{
    verse: BibleVerse;
    bookName: string;
    chapterNumber: number;
  } | null>(null);

  const [quickActionConfig, setQuickActionConfig] = useState<{
    isOpen: boolean;
    sourceText: string;
    reference: string;
    action?: any;
  }>({
    isOpen: false,
    sourceText: '',
    reference: '',
  });

  // Cross-view navigation parameters
  const [initialBibleTarget, setInitialBibleTarget] = useState<{
    bookId: string;
    chapter: number;
  }>({ bookId: 'GEN', chapter: 1 });

  const [initialAIChatPrompt, setInitialAIChatPrompt] = useState<string>('');
  const [readingSlug, setReadingSlug] = useState<string | undefined>(undefined);
  const [initialStudyParams, setInitialStudyParams] = useState<{
    theme?: string;
    book?: string;
    chapter?: number;
  }>({});

  // Specialized Hooks
  const { favorites, addFavorite, removeFavorite } = useFavorites(user?.id);
  const { notes, addNote, deleteNote, updateNote } = useNotes(user?.id);
  const { progress, markChapterRead, updateStreak } = useReadingProgress(user?.id);
  const { studies, saveStudy, deleteStudy } = useStudies(user?.id);

  // Guarantee valid non-undefined profile object
  const profile: UserProfile = authProfile || {
    id: user?.id || 'local-user',
    name: 'Estudante da Palavra',
    email: user?.email || 'estudante@biblia.app',
    studyLevel: 'intermediario',
    fontSize: 'normal',
    studyGoal: 'Leitura e Exegese Bíblica',
    dailyVerseNotification: true,
    plan: 'FREE',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256',
    streak: 1,
    lastActive: new Date().toISOString(),
  };

  // Check Onboarding on first visit
  useEffect(() => {
    const done = LocalStorageService.hasCompletedOnboarding();
    if (!done) {
      setIsOnboardingOpen(true);
    }
  }, []);

  // Update Profile
  const handleUpdateProfile = async (updated: Partial<UserProfile>) => {
    await updateAuthProfile(updated);
  };

  // Upgrade Plan
  const handleUpgradePlan = async (plan: 'PREMIUM') => {
    await handleUpdateProfile({ plan });
    await refreshUsage();
    setIsPricingOpen(false);
  };

  // Save Note Handler
  const handleSaveNote = async (
    title: string,
    content: string,
    reference?: string,
    tags?: string[]
  ) => {
    await addNote({
      title,
      text: content,
      biblicalReference: reference,
      tags: tags || ['Estudo'],
      color: '#C5A059',
    });
  };

  // Delete Note Handler
  const handleDeleteNote = async (id: string) => {
    await deleteNote(id);
  };

  // Save Favorite Handler
  const handleSaveFavorite = async (
    title: string,
    snippet: string,
    reference?: string
  ) => {
    await addFavorite({
      type: 'verse',
      title,
      snippet,
      reference,
      data: { reference },
    });
  };

  // Remove Favorite Handler
  const handleRemoveFavorite = async (id: string) => {
    await removeFavorite(id);
  };

  // Quick Action Trigger
  const handleOpenQuickAction = (
    sourceText: string,
    reference: string,
    action: any = 'deep_dive'
  ) => {
    setQuickActionConfig({
      isOpen: true,
      sourceText,
      reference,
      action,
    });
  };

  // Ask AI Cross Navigation
  const handleAskAI = (prompt: string) => {
    setInitialAIChatPrompt(prompt);
    setCurrentView('ai-chat');
  };

  // Navigate to Bible Cross Navigation
  const handleNavigateToBible = (bookId: string, chapter: number = 1) => {
    setInitialBibleTarget({ bookId, chapter });
    setCurrentView('bible');
  };

  // Generate Study Cross Navigation
  const handleGenerateStudy = (theme: string, book?: string, chapter?: number) => {
    setInitialStudyParams({ theme, book, chapter });
    setCurrentView('studies');
  };

  // Reading Chapter Completed
  const handleChapterCompleted = async (chapterKey: string, title: string) => {
    await markChapterRead(chapterKey, title);
  };

  // Render active view
  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <DashboardView
            profile={profile}
            progress={progress}
            recentNotes={notes}
            recentFavorites={favorites}
            onNavigate={(v) => {
              if (v === 'pricing') setIsPricingOpen(true);
              else if (v === 'auth') setIsAuthOpen(true);
              else setCurrentView(v);
            }}
            onAskAI={handleAskAI}
            onOpenQuickAction={(text, ref) => handleOpenQuickAction(text, ref || '', 'deep_dive')}
          />
        );

      case 'bible':
        return (
          <BibleReaderView
            initialBookId={initialBibleTarget.bookId}
            initialChapter={initialBibleTarget.chapter}
            studyLevel={profile.studyLevel || 'intermediario'}
            onVerseClick={(verse, bookName, chapNum) => {
              setSelectedVerseDetail({
                verse,
                bookName,
                chapterNumber: chapNum,
              });
            }}
            onAskAI={handleAskAI}
            onGenerateStudy={handleGenerateStudy}
            onChapterCompleted={handleChapterCompleted}
            onSaveNote={handleSaveNote}
            onSaveFavorite={handleSaveFavorite}
          />
        );

      case 'ai-chat':
        return (
          <AIChatView
            initialPrompt={initialAIChatPrompt}
            studyLevel={profile.studyLevel || 'intermediario'}
            limits={aiLimits}
            onOpenPricing={() => setIsPricingOpen(true)}
            onConsumeUsage={consumeAIUsage}
            onSaveToNotes={handleSaveNote}
            onSaveToFavorites={handleSaveFavorite}
            onNavigateToBible={handleNavigateToBible}
            onGenerateStudy={handleGenerateStudy}
          />
        );

      case 'studies':
        return (
          <StudyGeneratorView
            studyLevel={profile.studyLevel || 'intermediario'}
            initialTheme={initialStudyParams.theme}
            initialBook={initialStudyParams.book}
            initialChapter={initialStudyParams.chapter}
            savedStudies={studies}
            limits={aiLimits}
            onOpenPricing={() => setIsPricingOpen(true)}
            onConsumeUsage={consumeAIUsage}
            onSaveStudy={saveStudy}
            onDeleteStudy={deleteStudy}
            onSaveToNotes={handleSaveNote}
            onSaveToFavorites={handleSaveFavorite}
            onAskAI={handleAskAI}
          />
        );

      case 'characters':
        return (
          <CharactersView
            onAskAI={handleAskAI}
            onGenerateStudy={handleGenerateStudy}
            onSaveToFavorites={handleSaveFavorite}
          />
        );

      case 'maps':
        return (
          <MapsView
            onAskAI={handleAskAI}
            onNavigateToBible={handleNavigateToBible}
          />
        );

      case 'timeline':
        return (
          <TimelineView
            onAskAI={handleAskAI}
            onNavigateToBible={handleNavigateToBible}
          />
        );

      case 'library':
        return (
          <ContentReaderView
            slug={readingSlug}
            onBack={() => setReadingSlug(undefined)}
            onNavigateToBible={handleNavigateToBible}
            onAskAI={handleAskAI}
            onOpenPricing={() => setIsPricingOpen(true)}
          />
        );

      case 'admin-cms':
        return (
          <AdminCMSView
            onNavigateToItem={(slug) => {
              setReadingSlug(slug);
              setCurrentView('library');
            }}
            onAskAI={handleAskAI}
          />
        );

      case 'tabernacle':
        return (
          <TabernacleView
            defaultTab="tabernacle"
            onAskAI={handleAskAI}
          />
        );

      case 'knowledge':
        return (
          <KnowledgeExplorerView
            onAskAI={handleAskAI}
            onNavigateVerse={handleNavigateToBible}
          />
        );

      case 'temple':
        return (
          <TabernacleView
            defaultTab="temple"
            onAskAI={handleAskAI}
          />
        );

      case 'quiz':
        return (
          <QuizView
            limits={aiLimits}
            onOpenPricing={() => setIsPricingOpen(true)}
            onConsumeUsage={consumeAIUsage}
            onAskAI={handleAskAI}
            onUpdateStreak={updateStreak}
          />
        );

      case 'favorites':
        return (
          <FavoritesNotesView
            mode="favorites"
            favorites={favorites}
            notes={notes}
            onRemoveFavorite={handleRemoveFavorite}
            onSaveNote={handleSaveNote}
            onDeleteNote={handleDeleteNote}
            onAskAI={handleAskAI}
            onNavigateToBible={handleNavigateToBible}
          />
        );

      case 'notes':
        return (
          <FavoritesNotesView
            mode="notes"
            favorites={favorites}
            notes={notes}
            onRemoveFavorite={handleRemoveFavorite}
            onSaveNote={handleSaveNote}
            onDeleteNote={handleDeleteNote}
            onAskAI={handleAskAI}
            onNavigateToBible={handleNavigateToBible}
          />
        );

      case 'profile':
        return (
          <ProfileView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onOpenPricing={() => setIsPricingOpen(true)}
            onClearData={() => {
              localStorage.clear();
              window.location.reload();
            }}
          />
        );

      default:
        return (
          <DashboardView
            profile={profile}
            progress={progress}
            recentNotes={notes}
            recentFavorites={favorites}
            onNavigate={setCurrentView}
            onAskAI={handleAskAI}
            onOpenQuickAction={(text, ref) => handleOpenQuickAction(text, ref || '', 'deep_dive')}
          />
        );
    }
  };

  return (
    <div
      id="app-root-container"
      className="flex h-screen w-screen overflow-hidden bg-[#0A0F1E] text-slate-100 antialiased font-sans"
    >
      {/* Sophisticated Dark Sidebar */}
      <Sidebar
        currentView={currentView}
        onNavigate={(view) => {
          if (view === 'pricing') {
            setIsPricingOpen(true);
          } else {
            setCurrentView(view);
          }
        }}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        favoritesCount={favorites.length}
        notesCount={notes.length}
      />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Global Header */}
        <Header
          currentView={currentView}
          onNavigate={(view) => {
            if (view === 'pricing') setIsPricingOpen(true);
            else setCurrentView(view);
          }}
          profile={profile}
          streak={progress.currentStreak || 1}
          onOpenSearch={() => {
            handleAskAI('Buscar temas e versículos na Bíblia');
          }}
          onOpenPricing={() => setIsPricingOpen(true)}
          onLevelChange={(lvl) => handleUpdateProfile({ studyLevel: lvl })}
        />

        {/* Dynamic Page Container */}
        <main
          id="main-app-viewport"
          className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 pb-20 md:pb-8 bg-[#0A0F1E]"
        >
          <div className="mx-auto max-w-7xl">{renderCurrentView()}</div>
        </main>
      </div>

      {/* Modals */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => {
          setIsOnboardingOpen(false);
          LocalStorageService.setOnboardingCompleted();
        }}
        onSelectFlow={(view, level) => {
          if (level) handleUpdateProfile({ studyLevel: level });
          setCurrentView(view);
          LocalStorageService.setOnboardingCompleted();
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={signIn}
        onRegister={signUp}
      />

      <PricingModal
        isOpen={isPricingOpen}
        onClose={() => setIsPricingOpen(false)}
        profile={profile}
        onUpgradePlan={handleUpgradePlan}
      />

      <VerseDetailModal
        isOpen={!!selectedVerseDetail}
        verse={selectedVerseDetail?.verse || null}
        bookName={selectedVerseDetail?.bookName || ''}
        chapterNumber={selectedVerseDetail?.chapterNumber || 1}
        onClose={() => setSelectedVerseDetail(null)}
        onAskAI={handleAskAI}
        onGenerateStudy={handleGenerateStudy}
        onSaveToNotes={handleSaveNote}
        onSaveToFavorites={handleSaveFavorite}
      />

      <QuickActionModal
        isOpen={quickActionConfig.isOpen}
        onClose={() =>
          setQuickActionConfig((prev) => ({ ...prev, isOpen: false }))
        }
        sourceText={quickActionConfig.sourceText}
        reference={quickActionConfig.reference}
        defaultAction={quickActionConfig.action}
        onSaveToNotes={handleSaveNote}
        onSaveToFavorites={handleSaveFavorite}
      />
    </div>
  );
}
