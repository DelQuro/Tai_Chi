// ZenFlow - Application Constants

export const APP_NAME = 'ZenFlow';
export const APP_TAGLINE = 'Tai Chi Meditation & Learning';
export const APP_DESCRIPTION = 'Learn Tai Chi at your own pace with guided video instruction and ambient meditation audio.';

// Download and storage limits
export const MAX_DOWNLOAD_SIZE_BYTES = 500 * 1024 * 1024; // 500MB
export const STORAGE_WARNING_THRESHOLD_BYTES = 400 * 1024 * 1024; // 400MB warning
export const VIDEO_QUALITY_DEFAULT = 'medium'; // low | medium | high

// Video player settings
export const CONTROLS_HIDE_DELAY_MS = 3000;
export const DEFAULT_PLAYBACK_SPEED = 1;
export const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5] as const;
export const DEFAULT_VOLUME = 0.8;

// Audio layer settings
export const DEFAULT_AUDIO_VOLUME = 0.4;
export const DEFAULT_AUDIO_TRACK_ID = 'silence';

// Session timer presets (in minutes)
export const SESSION_DURATIONS = [5, 10, 20, 30] as const;

// Feedback prompt delay (ms after video ends)
export const FEEDBACK_PROMPT_DELAY_MS = 3000;

// Animation durations (Tai Chi-appropriate: slow and flowing)
export const ANIMATION_DURATION_FAST = 200;
export const ANIMATION_DURATION_NORMAL = 400;
export const ANIMATION_DURATION_SLOW = 600;

// Touch targets (accessibility)
export const MIN_TOUCH_TARGET_SIZE = 44; // px

// Pagination
export const MOVES_PER_PAGE = 12;
export const SEQUENCES_PER_PAGE = 6;

// Local storage keys
export const STORAGE_KEYS = {
  THEME: 'zenflow-theme',
  PREFERENCES: 'zenflow-preferences',
  PROGRESS: 'zenflow-progress',
  FAVORITES: 'zenflow-favorites',
  DOWNLOADS: 'zenflow-downloads',
  FEEDBACK: 'zenflow-feedback',
  SESSIONS: 'zenflow-sessions',
  ANALYTICS_OPT_OUT: 'zenflow-analytics-opt-out',
} as const;

// IndexedDB configuration
export const IDB_NAME = 'zenflow-db';
export const IDB_VERSION = 1;
export const IDB_STORES = {
  PROGRESS: 'progress',
  FAVORITES: 'favorites',
  DOWNLOADS: 'downloads',
  PREFERENCES: 'preferences',
  FEEDBACK: 'feedback',
  SESSIONS: 'sessions',
} as const;

// Service Worker cache names
export const SW_CACHE_NAMES = {
  STATIC: 'zenflow-static-v1',
  VIDEOS: 'zenflow-videos-v1',
  AUDIO: 'zenflow-audio-v1',
  IMAGES: 'zenflow-images-v1',
} as const;

// PostHog Analytics (free tier)
export const POSTHOG_API_KEY = process.env.NEXT_PUBLIC_POSTHOG_API_KEY || '';
export const POSTHOG_HOST = 'https://app.posthog.com';

// Difficulty colors (using design tokens)
export const DIFFICULTY_COLORS = {
  beginner: {
    bg: 'bg-emerald-500/20',
    text: 'text-emerald-400',
    border: 'border-emerald-500/30',
  },
  intermediate: {
    bg: 'bg-amber-500/20',
    text: 'text-amber-400',
    border: 'border-amber-500/30',
  },
  advanced: {
    bg: 'bg-rose-500/20',
    text: 'text-rose-400',
    border: 'border-rose-500/30',
  },
} as const;

// Placeholder content notice
export const PLACEHOLDER_NOTICE = 'Demo — replace with licensed Tai Chi content before publishing.';
