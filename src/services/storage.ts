import {
  UserProfile,
  ReadingProgress,
  UserNote,
  FavoriteItem,
  GeneratedStudy,
  AIMessage,
  AIUsageMetrics,
} from '../types';

const STORAGE_KEYS = {
  PROFILE: 'biblia_ia_profile',
  PROGRESS: 'biblia_ia_progress',
  NOTES: 'biblia_ia_notes',
  FAVORITES: 'biblia_ia_favorites',
  STUDIES: 'biblia_ia_studies',
  CHAT_MESSAGES: 'biblia_ia_chat_messages',
  USAGE: 'biblia_ia_usage',
  ONBOARDING_DONE: 'biblia_ia_onboarding_done',
};

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Estudante da Palavra',
  email: 'estudante@biblia.app',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  studyLevel: 'intermediario',
  preferredTheme: 'light',
  fontSize: 'normal',
  studyGoal: 'Ler a Bíblia diariamente e aprofundar em teologia bíblica e línguas originais.',
  plan: 'FREE',
  dailyVerseNotification: true,
};

export const DEFAULT_PROGRESS: ReadingProgress = {
  completedChapters: ['GEN-1', 'PSA-23', 'MAT-5', 'JHN-3', 'ROM-8'],
  currentStreak: 7,
  lastReadDate: new Date().toISOString().split('T')[0],
  dailyGoalMinutes: 15,
  totalMinutesRead: 145,
  readHistory: [
    { date: '2026-08-17', reference: 'ROM-8', title: 'Romanos 8 - Vida no Espírito' },
    { date: '2026-08-16', reference: 'JHN-3', title: 'João 3 - Novo Nascimento' },
    { date: '2026-08-15', reference: 'MAT-5', title: 'Mateus 5 - Bem-Aventuranças' },
    { date: '2026-08-14', reference: 'PSA-23', title: 'Salmos 23 - O Bom Pastor' },
    { date: '2026-08-13', reference: 'GEN-1', title: 'Gênesis 1 - A Criação' },
  ],
};

export const DEFAULT_NOTES: UserNote[] = [
  {
    id: 'note-1',
    title: 'Meditação sobre a Graça em Romanos 8',
    text: 'A expressão "nenhuma condenação" (katakrima) indica a quitação judicial total pelo sangue de Cristo. Nada pode nos separar do amor de Deus!',
    biblicalReference: 'Rm 8:1; Rm 8:38-39',
    tags: ['Graça', 'Justificação', 'Segurança'],
    color: '#dbeafe',
    createdAt: '2026-08-16T14:30:00.000Z',
    updatedAt: '2026-08-16T14:30:00.000Z',
  },
  {
    id: 'note-2',
    title: 'Significado de Agape em João 3:16',
    text: 'O amor Agape não depende do merecimento do objeto amado, mas é uma decisão voluntária e sacrificial de Deus em doar o que tem de mais precioso.',
    biblicalReference: 'Jo 3:16',
    tags: ['Amor de Deus', 'Grego Koiné', 'Cristologia'],
    color: '#fef3c7',
    createdAt: '2026-08-15T09:15:00.000Z',
    updatedAt: '2026-08-15T09:15:00.000Z',
  }
];

export const DEFAULT_FAVORITES: FavoriteItem[] = [
  {
    id: 'fav-1',
    type: 'verse',
    title: 'Salmos 23:1',
    subtitle: 'O Bom Pastor',
    snippet: 'O SENHOR é o meu pastor; nada me faltará.',
    reference: 'Sl 23:1',
    data: { bookId: 'PSA', chapter: 23, verse: 1 },
    createdAt: '2026-08-16T10:00:00.000Z',
  },
  {
    id: 'fav-2',
    type: 'verse',
    title: 'João 3:16',
    subtitle: 'O Amor de Deus',
    snippet: 'Porque Deus amou o mundo tanto, que deu o seu Filho unigênito...',
    reference: 'Jo 3:16',
    data: { bookId: 'JHN', chapter: 3, verse: 16 },
    createdAt: '2026-08-15T11:20:00.000Z',
  },
  {
    id: 'fav-3',
    type: 'character',
    title: 'Apóstolo Paulo',
    subtitle: 'Apóstolo dos Gentios',
    snippet: 'Hebreu de hebreus, autor de 13 epístolas que fundamentam a teologia da graça.',
    reference: 'At 9; Rm 1:1',
    data: { characterId: 'paulo' },
    createdAt: '2026-08-14T18:00:00.000Z',
  }
];

export const LocalStorageService = {
  getProfile: (): UserProfile => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (!data) return { ...DEFAULT_PROFILE };
      const parsed = JSON.parse(data);
      return {
        ...DEFAULT_PROFILE,
        ...(parsed || {}),
        studyLevel: (parsed && parsed.studyLevel) || DEFAULT_PROFILE.studyLevel,
        plan: (parsed && parsed.plan) || DEFAULT_PROFILE.plan,
      };
    } catch {
      return { ...DEFAULT_PROFILE };
    }
  },
  saveProfile: (profile: UserProfile): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.error(e);
    }
  },

  getProgress: (): ReadingProgress => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
      return data ? JSON.parse(data) : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  },
  saveProgress: (progress: ReadingProgress): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
    } catch (e) {
      console.error(e);
    }
  },
  markChapterCompleted: (chapterKey: string, title: string): ReadingProgress => {
    const progress = LocalStorageService.getProgress();
    if (!progress.completedChapters.includes(chapterKey)) {
      progress.completedChapters.push(chapterKey);
      progress.readHistory.unshift({
        date: new Date().toISOString().split('T')[0],
        reference: chapterKey,
        title,
      });
      progress.totalMinutesRead += 10;
      LocalStorageService.saveProgress(progress);
    }
    return progress;
  },

  getNotes: (): UserNote[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.NOTES);
      return data ? JSON.parse(data) : DEFAULT_NOTES;
    } catch {
      return DEFAULT_NOTES;
    }
  },
  saveNotes: (notes: UserNote[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
    } catch (e) {
      console.error(e);
    }
  },
  addNote: (note: Omit<UserNote, 'id' | 'createdAt' | 'updatedAt'>): UserNote => {
    const notes = LocalStorageService.getNotes();
    const newNote: UserNote = {
      ...note,
      id: `note-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    notes.unshift(newNote);
    LocalStorageService.saveNotes(notes);
    return newNote;
  },
  updateNote: (id: string, updated: Partial<UserNote>): void => {
    const notes = LocalStorageService.getNotes();
    const idx = notes.findIndex((n) => n.id === id);
    if (idx >= 0) {
      notes[idx] = { ...notes[idx], ...updated, updatedAt: new Date().toISOString() };
      LocalStorageService.saveNotes(notes);
    }
  },
  deleteNote: (id: string): void => {
    const notes = LocalStorageService.getNotes().filter((n) => n.id !== id);
    LocalStorageService.saveNotes(notes);
  },

  getFavorites: (): FavoriteItem[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return data ? JSON.parse(data) : DEFAULT_FAVORITES;
    } catch {
      return DEFAULT_FAVORITES;
    }
  },
  saveFavorites: (favs: FavoriteItem[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favs));
    } catch (e) {
      console.error(e);
    }
  },
  toggleFavorite: (item: Omit<FavoriteItem, 'id' | 'createdAt'>): boolean => {
    const favs = LocalStorageService.getFavorites();
    const existingIndex = favs.findIndex((f) => f.title === item.title && f.type === item.type);
    if (existingIndex >= 0) {
      favs.splice(existingIndex, 1);
      LocalStorageService.saveFavorites(favs);
      return false; // removed
    } else {
      favs.unshift({
        ...item,
        id: `fav-${Date.now()}`,
        createdAt: new Date().toISOString(),
      });
      LocalStorageService.saveFavorites(favs);
      return true; // added
    }
  },
  isFavorite: (title: string, type: string): boolean => {
    const favs = LocalStorageService.getFavorites();
    return favs.some((f) => f.title === title && f.type === type);
  },

  getStudies: (): GeneratedStudy[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.STUDIES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
  getSavedStudies: (): GeneratedStudy[] => {
    return LocalStorageService.getStudies();
  },
  saveStudies: (studies: GeneratedStudy[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.STUDIES, JSON.stringify(studies));
    } catch (e) {
      console.error(e);
    }
  },
  saveStudy: (study: GeneratedStudy): void => {
    const studies = LocalStorageService.getStudies();
    const idx = studies.findIndex((s) => s.id === study.id);
    if (idx >= 0) {
      studies[idx] = study;
    } else {
      studies.unshift(study);
    }
    LocalStorageService.saveStudies(studies);
  },
  addStudy: (study: GeneratedStudy): void => {
    LocalStorageService.saveStudy(study);
  },
  deleteStudy: (id: string): void => {
    const studies = LocalStorageService.getStudies().filter((s) => s.id !== id);
    LocalStorageService.saveStudies(studies);
  },

  isOnboardingDone: (): boolean => {
    return localStorage.getItem(STORAGE_KEYS.ONBOARDING_DONE) === 'true';
  },
  hasCompletedOnboarding: (): boolean => {
    return localStorage.getItem(STORAGE_KEYS.ONBOARDING_DONE) === 'true';
  },
  setOnboardingDone: (): void => {
    localStorage.setItem(STORAGE_KEYS.ONBOARDING_DONE, 'true');
  },
  setOnboardingCompleted: (): void => {
    localStorage.setItem(STORAGE_KEYS.ONBOARDING_DONE, 'true');
  },
};
