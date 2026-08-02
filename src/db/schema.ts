import {
  pgTable,
  varchar,
  text,
  timestamp,
  integer,
  real,
  boolean,
  uuid,
} from 'drizzle-orm/pg-core';

// User Progress - tracks watched moves
export const userProgress = pgTable('user_progress', {
  id: uuid('id').defaultRandom().primaryKey(),
  sessionId: varchar('session_id', { length: 255 }).notNull(), // Browser session identifier
  moveId: varchar('move_id', { length: 100 }).notNull(),
  watchedAt: timestamp('watched_at').defaultNow().notNull(),
  completedPercent: real('completed_percent').default(0).notNull(),
  sessionDurationSeconds: integer('session_duration_seconds').default(0).notNull(),
});

// User Favorites - bookmarked moves and sequences
export const userFavorites = pgTable('user_favorites', {
  id: uuid('id').defaultRandom().primaryKey(),
  sessionId: varchar('session_id', { length: 255 }).notNull(),
  itemId: varchar('item_id', { length: 100 }).notNull(),
  itemType: varchar('item_type', { length: 20 }).notNull(), // 'move' | 'sequence'
  addedAt: timestamp('added_at').defaultNow().notNull(),
});

// User Downloads - offline content cache tracking
export const userDownloads = pgTable('user_downloads', {
  id: uuid('id').defaultRandom().primaryKey(),
  sessionId: varchar('session_id', { length: 255 }).notNull(),
  itemId: varchar('item_id', { length: 100 }).notNull(),
  itemType: varchar('item_type', { length: 20 }).notNull(),
  downloadedAt: timestamp('downloaded_at').defaultNow().notNull(),
  fileSizeBytes: integer('file_size_bytes').default(0).notNull(),
  localPath: text('local_path').notNull(),
  status: varchar('status', { length: 20 }).default('pending').notNull(),
});

// User Preferences - app settings
export const userPreferences = pgTable('user_preferences', {
  id: uuid('id').defaultRandom().primaryKey(),
  sessionId: varchar('session_id', { length: 255 }).notNull().unique(),
  theme: varchar('theme', { length: 10 }).default('dark').notNull(),
  defaultAudioTrackId: varchar('default_audio_track_id', { length: 100 }).default('silence').notNull(),
  defaultPlaybackSpeed: real('default_playback_speed').default(1).notNull(),
  analyticsEnabled: boolean('analytics_enabled').default(true).notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// User Feedback - move clarity ratings
export const userFeedback = pgTable('user_feedback', {
  id: uuid('id').defaultRandom().primaryKey(),
  sessionId: varchar('session_id', { length: 255 }).notNull(),
  moveId: varchar('move_id', { length: 100 }).notNull(),
  rating: varchar('rating', { length: 20 }).notNull(), // 'clear' | 'unclear'
  submittedAt: timestamp('submitted_at').defaultNow().notNull(),
});

// Practice Sessions - full practice session tracking
export const practiceSessions = pgTable('practice_sessions', {
  id: uuid('id').defaultRandom().primaryKey(),
  sessionId: varchar('session_id', { length: 255 }).notNull(),
  pathId: varchar('path_id', { length: 100 }),
  sequenceId: varchar('sequence_id', { length: 100 }),
  startedAt: timestamp('started_at').defaultNow().notNull(),
  completedAt: timestamp('completed_at'),
  movesCompleted: integer('moves_completed').default(0).notNull(),
  totalMoves: integer('total_moves').notNull(),
  durationSeconds: integer('duration_seconds').default(0).notNull(),
});

// Types for insert/select
export type UserProgress = typeof userProgress.$inferSelect;
export type NewUserProgress = typeof userProgress.$inferInsert;

export type UserFavorite = typeof userFavorites.$inferSelect;
export type NewUserFavorite = typeof userFavorites.$inferInsert;

export type UserDownload = typeof userDownloads.$inferSelect;
export type NewUserDownload = typeof userDownloads.$inferInsert;

export type UserPreference = typeof userPreferences.$inferSelect;
export type NewUserPreference = typeof userPreferences.$inferInsert;

export type UserFeedbackRecord = typeof userFeedback.$inferSelect;
export type NewUserFeedback = typeof userFeedback.$inferInsert;

export type PracticeSession = typeof practiceSessions.$inferSelect;
export type NewPracticeSession = typeof practiceSessions.$inferInsert;
