'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { ThemeMode, PlaybackSpeed } from '@/types';
import { DEFAULT_PLAYBACK_SPEED, DEFAULT_AUDIO_TRACK_ID, DEFAULT_AUDIO_VOLUME, DEFAULT_VOLUME } from '@/lib/constants';

// Generate a unique session ID for this browser
function generateSessionId(): string {
  if (typeof window === 'undefined') return '';
  const stored = localStorage.getItem('zenflow-session-id');
  if (stored) return stored;
  const id = `session-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  localStorage.setItem('zenflow-session-id', id);
  return id;
}

interface AppState {
  // Session
  sessionId: string;
  initializeSession: () => void;

  // Theme
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;

  // Video Player
  isPlaying: boolean;
  isMuted: boolean;
  isLooping: boolean;
  playbackSpeed: PlaybackSpeed;
  volume: number;
  controlsVisible: boolean;
  setIsPlaying: (playing: boolean) => void;
  setIsMuted: (muted: boolean) => void;
  setIsLooping: (looping: boolean) => void;
  setPlaybackSpeed: (speed: PlaybackSpeed) => void;
  setVolume: (volume: number) => void;
  setControlsVisible: (visible: boolean) => void;

  // Audio Layer
  selectedAudioTrackId: string;
  audioVolume: number;
  isAudioPlaying: boolean;
  setSelectedAudioTrackId: (id: string) => void;
  setAudioVolume: (volume: number) => void;
  setIsAudioPlaying: (playing: boolean) => void;

  // Navigation
  currentMoveIndex: number;
  setCurrentMoveIndex: (index: number) => void;

  // Download status
  downloadingItems: Set<string>;
  addDownloadingItem: (itemId: string) => void;
  removeDownloadingItem: (itemId: string) => void;

  // Analytics opt-out
  analyticsEnabled: boolean;
  setAnalyticsEnabled: (enabled: boolean) => void;

  // UI State
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Session
      sessionId: '',
      initializeSession: () => {
        const id = generateSessionId();
        set({ sessionId: id });
      },

      // Theme - dark is default
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

      // Video Player
      isPlaying: false,
      isMuted: false,
      isLooping: false,
      playbackSpeed: DEFAULT_PLAYBACK_SPEED as PlaybackSpeed,
      volume: DEFAULT_VOLUME,
      controlsVisible: true,
      setIsPlaying: (playing) => set({ isPlaying: playing }),
      setIsMuted: (muted) => set({ isMuted: muted }),
      setIsLooping: (looping) => set({ isLooping: looping }),
      setPlaybackSpeed: (speed) => set({ playbackSpeed: speed }),
      setVolume: (volume) => set({ volume }),
      setControlsVisible: (visible) => set({ controlsVisible: visible }),

      // Audio Layer
      selectedAudioTrackId: DEFAULT_AUDIO_TRACK_ID,
      audioVolume: DEFAULT_AUDIO_VOLUME,
      isAudioPlaying: false,
      setSelectedAudioTrackId: (id) => set({ selectedAudioTrackId: id }),
      setAudioVolume: (volume) => set({ audioVolume: volume }),
      setIsAudioPlaying: (playing) => set({ isAudioPlaying: playing }),

      // Navigation
      currentMoveIndex: 0,
      setCurrentMoveIndex: (index) => set({ currentMoveIndex: index }),

      // Downloads
      downloadingItems: new Set(),
      addDownloadingItem: (itemId) =>
        set((state) => ({
          downloadingItems: new Set(state.downloadingItems).add(itemId),
        })),
      removeDownloadingItem: (itemId) =>
        set((state) => {
          const newSet = new Set(state.downloadingItems);
          newSet.delete(itemId);
          return { downloadingItems: newSet };
        }),

      // Analytics
      analyticsEnabled: true,
      setAnalyticsEnabled: (enabled) => set({ analyticsEnabled: enabled }),

      // UI
      sidebarOpen: false,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
    }),
    {
      name: 'zenflow-app-store',
      storage: createJSONStorage(() => {
        if (typeof window === 'undefined') {
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          };
        }
        return localStorage;
      }),
      partialize: (state: AppState) => ({
        theme: state.theme,
        playbackSpeed: state.playbackSpeed,
        volume: state.volume,
        selectedAudioTrackId: state.selectedAudioTrackId,
        audioVolume: state.audioVolume,
        isLooping: state.isLooping,
        analyticsEnabled: state.analyticsEnabled,
      }),
    }
  )
);

// Session timer store for practice sessions
interface SessionTimerState {
  targetDurationMinutes: number;
  elapsedSeconds: number;
  isActive: boolean;
  isPaused: boolean;
  startSession: (minutes: number) => void;
  pauseSession: () => void;
  resumeSession: () => void;
  stopSession: () => void;
  tick: () => void;
  reset: () => void;
}

export const useSessionTimerStore = create<SessionTimerState>((set) => ({
  targetDurationMinutes: 10,
  elapsedSeconds: 0,
  isActive: false,
  isPaused: false,

  startSession: (minutes) =>
    set({
      targetDurationMinutes: minutes,
      elapsedSeconds: 0,
      isActive: true,
      isPaused: false,
    }),

  pauseSession: () => set({ isPaused: true }),

  resumeSession: () => set({ isPaused: false }),

  stopSession: () =>
    set({
      isActive: false,
      isPaused: false,
    }),

  tick: () =>
    set((state) => {
      if (!state.isActive || state.isPaused) return state;
      return { elapsedSeconds: state.elapsedSeconds + 1 };
    }),

  reset: () =>
    set({
      elapsedSeconds: 0,
      isActive: false,
      isPaused: false,
    }),
}));
