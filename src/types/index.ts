// ZenFlow - Tai Chi Meditation & Learning App
// Core Type Definitions

export interface TaiChiMove {
  id: string;
  name: string;
  chineseName?: string;
  description: string;
  breathingCue: string;
  mentalFocusCue: string;
  commonMistakes: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  durationSeconds: number;
  benefits: string[];
  videoUrl: string;
  thumbnailUrl: string;
  tags: string[];
}

export interface TaiChiSequence {
  id: string;
  name: string;
  description: string;
  style: 'Yang' | 'Chen' | 'Wu' | 'Mixed' | 'Beginner';
  totalDurationMinutes: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  moveIds: string[];
  coverImageUrl: string;
  benefits: string[];
  isDownloadable: boolean;
}

export interface LearningPath {
  id: string;
  name: string;
  tagline: string;
  targetUser: string;
  description: string;
  sequenceIds: string[];
  totalWeeks: number;
  sessionsPerWeek: number;
  iconName: string;
}

export interface AudioTrack {
  id: string;
  name: string;
  type: 'flowing-water' | 'forest' | 'tibetan-bowls' | 'silence' | 'wind';
  durationSeconds: number;
  audioUrl: string;
  isLoopable: boolean;
}

// User data types (stored in database)
export interface UserProgress {
  id: string;
  moveId: string;
  watchedAt: Date;
  completedPercent: number;
  sessionDurationSeconds: number;
}

export interface UserFavorite {
  id: string;
  itemId: string;
  itemType: 'move' | 'sequence';
  addedAt: Date;
}

export interface UserDownload {
  id: string;
  itemId: string;
  itemType: 'move' | 'sequence';
  downloadedAt: Date;
  fileSizeBytes: number;
  localPath: string;
  status: 'pending' | 'downloading' | 'complete' | 'error';
}

export interface UserPreferences {
  id: string;
  theme: 'dark' | 'light';
  defaultAudioTrackId: string;
  defaultPlaybackSpeed: number;
  analyticsEnabled: boolean;
  updatedAt: Date;
}

export interface UserFeedback {
  id: string;
  moveId: string;
  rating: 'clear' | 'unclear';
  submittedAt: Date;
}

export interface PracticeSession {
  id: string;
  pathId?: string;
  sequenceId?: string;
  startedAt: Date;
  completedAt?: Date;
  movesCompleted: number;
  totalMoves: number;
  durationSeconds: number;
}

// UI State types
export interface VideoPlayerState {
  isPlaying: boolean;
  isMuted: boolean;
  isLooping: boolean;
  playbackSpeed: number;
  currentTime: number;
  duration: number;
  buffered: number;
  volume: number;
  isFullscreen: boolean;
  controlsVisible: boolean;
}

export interface AudioLayerState {
  selectedTrackId: string;
  isPlaying: boolean;
  volume: number;
}

export interface SessionTimerState {
  targetDurationMinutes: number;
  elapsedSeconds: number;
  isActive: boolean;
  isPaused: boolean;
}

// Filter and search types
export interface MoveFilters {
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  minDuration?: number;
  maxDuration?: number;
  tags?: string[];
  searchQuery?: string;
}

export interface SequenceFilters {
  style?: TaiChiSequence['style'];
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  searchQuery?: string;
}

// Analytics event types
export interface AnalyticsEvent {
  name: string;
  properties: Record<string, string | number | boolean>;
  timestamp: Date;
}

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type ThemeMode = 'dark' | 'light';
export type PlaybackSpeed = 0.5 | 0.75 | 1 | 1.25 | 1.5;
