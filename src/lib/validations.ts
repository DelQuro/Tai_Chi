import { z } from 'zod';

// Difficulty enum
export const difficultySchema = z.enum(['beginner', 'intermediate', 'advanced']);

// Tai Chi Move schema
export const taiChiMoveSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(100),
  chineseName: z.string().optional(),
  description: z.string().min(1).max(2000),
  breathingCue: z.string().min(1).max(500),
  mentalFocusCue: z.string().min(1).max(500),
  commonMistakes: z.array(z.string()).min(1).max(10),
  difficulty: difficultySchema,
  durationSeconds: z.number().int().min(5).max(600),
  benefits: z.array(z.string()).min(1).max(10),
  videoUrl: z.string().url(),
  thumbnailUrl: z.string().url(),
  tags: z.array(z.string()).max(20),
});

// Sequence style enum
export const sequenceStyleSchema = z.enum(['Yang', 'Chen', 'Wu', 'Mixed', 'Beginner']);

// Tai Chi Sequence schema
export const taiChiSequenceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(100),
  description: z.string().min(1).max(2000),
  style: sequenceStyleSchema,
  totalDurationMinutes: z.number().int().min(1).max(120),
  difficulty: difficultySchema,
  moveIds: z.array(z.string()).min(1).max(100),
  coverImageUrl: z.string().url(),
  benefits: z.array(z.string()).min(1).max(10),
  isDownloadable: z.boolean(),
});

// Learning Path schema
export const learningPathSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(100),
  tagline: z.string().min(1).max(200),
  targetUser: z.string().min(1).max(500),
  description: z.string().min(1).max(2000),
  sequenceIds: z.array(z.string()).min(1).max(50),
  totalWeeks: z.number().int().min(1).max(52),
  sessionsPerWeek: z.number().int().min(1).max(7),
  iconName: z.string().min(1),
});

// Audio track type enum
export const audioTrackTypeSchema = z.enum(['flowing-water', 'forest', 'tibetan-bowls', 'silence', 'wind']);

// Audio Track schema
export const audioTrackSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(100),
  type: audioTrackTypeSchema,
  durationSeconds: z.number().int().min(0),
  audioUrl: z.string(),
  isLoopable: z.boolean(),
});

// User Progress schema
export const userProgressSchema = z.object({
  id: z.string().min(1),
  moveId: z.string().min(1),
  watchedAt: z.date(),
  completedPercent: z.number().min(0).max(1),
  sessionDurationSeconds: z.number().int().min(0),
});

// User Favorite schema
export const userFavoriteSchema = z.object({
  id: z.string().min(1),
  itemId: z.string().min(1),
  itemType: z.enum(['move', 'sequence']),
  addedAt: z.date(),
});

// User Download schema
export const userDownloadSchema = z.object({
  id: z.string().min(1),
  itemId: z.string().min(1),
  itemType: z.enum(['move', 'sequence']),
  downloadedAt: z.date(),
  fileSizeBytes: z.number().int().min(0),
  localPath: z.string(),
  status: z.enum(['pending', 'downloading', 'complete', 'error']),
});

// User Preferences schema
export const userPreferencesSchema = z.object({
  id: z.string().min(1),
  theme: z.enum(['dark', 'light']),
  defaultAudioTrackId: z.string().min(1),
  defaultPlaybackSpeed: z.number().min(0.25).max(2),
  analyticsEnabled: z.boolean(),
  updatedAt: z.date(),
});

// User Feedback schema
export const userFeedbackSchema = z.object({
  id: z.string().min(1),
  moveId: z.string().min(1),
  rating: z.enum(['clear', 'unclear']),
  submittedAt: z.date(),
});

// Practice Session schema
export const practiceSessionSchema = z.object({
  id: z.string().min(1),
  pathId: z.string().optional(),
  sequenceId: z.string().optional(),
  startedAt: z.date(),
  completedAt: z.date().optional(),
  movesCompleted: z.number().int().min(0),
  totalMoves: z.number().int().min(1),
  durationSeconds: z.number().int().min(0),
});

// Move Filters schema
export const moveFiltersSchema = z.object({
  difficulty: difficultySchema.optional(),
  minDuration: z.number().int().min(0).optional(),
  maxDuration: z.number().int().min(0).optional(),
  tags: z.array(z.string()).optional(),
  searchQuery: z.string().optional(),
});

// Sequence Filters schema
export const sequenceFiltersSchema = z.object({
  style: sequenceStyleSchema.optional(),
  difficulty: difficultySchema.optional(),
  searchQuery: z.string().optional(),
});

// Playback speed validation
export const playbackSpeedSchema = z.number().refine(
  (val) => [0.5, 0.75, 1, 1.25, 1.5].includes(val),
  { message: 'Invalid playback speed' }
);

// Volume validation (0-1)
export const volumeSchema = z.number().min(0).max(1);

// Type exports from schemas
export type TaiChiMoveInput = z.infer<typeof taiChiMoveSchema>;
export type TaiChiSequenceInput = z.infer<typeof taiChiSequenceSchema>;
export type LearningPathInput = z.infer<typeof learningPathSchema>;
export type AudioTrackInput = z.infer<typeof audioTrackSchema>;
export type UserProgressInput = z.infer<typeof userProgressSchema>;
export type UserFavoriteInput = z.infer<typeof userFavoriteSchema>;
export type UserDownloadInput = z.infer<typeof userDownloadSchema>;
export type UserPreferencesInput = z.infer<typeof userPreferencesSchema>;
export type UserFeedbackInput = z.infer<typeof userFeedbackSchema>;
export type PracticeSessionInput = z.infer<typeof practiceSessionSchema>;
export type MoveFiltersInput = z.infer<typeof moveFiltersSchema>;
export type SequenceFiltersInput = z.infer<typeof sequenceFiltersSchema>;
