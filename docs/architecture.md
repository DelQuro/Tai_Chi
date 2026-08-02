# ZenFlow - Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                        ZenFlow PWA                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌───────────┐ │
│  │   Pages     │  │ Components  │  │   Hooks     │  │  Store    │ │
│  │             │  │             │  │             │  │ (Zustand) │ │
│  │ - Home      │  │ - Video     │  │ - useApp    │  │           │ │
│  │ - Library   │  │   Player    │  │   Store     │  │ - Theme   │ │
│  │ - Practice  │  │ - Audio     │  │ - useTimer  │  │ - Player  │ │
│  │ - Progress  │  │   Layer     │  │             │  │ - Audio   │ │
│  │ - Settings  │  │ - Cards     │  │             │  │           │ │
│  └─────────────┘  │ - UI        │  │             │  │           │ │
│                   └─────────────┘  └─────────────┘  └───────────┘ │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────────┐│
│  │                        Data Layer                               ││
│  │  ┌───────────────┐  ┌───────────────┐  ┌───────────────────┐   ││
│  │  │ Static Data   │  │ PostgreSQL    │  │ Local Storage     │   ││
│  │  │ (TypeScript)  │  │ (Drizzle)     │  │ (Zustand Persist) │   ││
│  │  │               │  │               │  │                   │   ││
│  │  │ - Moves       │  │ - Progress    │  │ - Preferences     │   ││
│  │  │ - Sequences   │  │ - Favorites   │  │ - Theme           │   ││
│  │  │ - Paths       │  │ - Downloads   │  │ - Session data    │   ││
│  │  │ - Audio       │  │ - Feedback    │  │                   │   ││
│  │  └───────────────┘  └───────────────┘  └───────────────────┘   ││
│  └─────────────────────────────────────────────────────────────────┘│
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      External Services                             │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────────────┐   │
│  │ Video CDN     │  │ Audio CDN     │  │ PostHog (Optional)    │   │
│  │ (Pexels/Own)  │  │ (Freesound)   │  │ (Analytics)           │   │
│  └───────────────┘  └───────────────┘  └───────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

## Directory Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/                # API routes
│   │   └── health/         # Health check endpoint
│   ├── library/            # Browse moves and sequences
│   │   ├── moves/          # Move listing and detail
│   │   └── sequences/      # Sequence listing and detail
│   ├── practice/           # Practice sessions
│   │   ├── session/        # Timed practice session
│   │   └── paths/          # Learning path detail
│   ├── progress/           # User progress tracking
│   ├── settings/           # App settings
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles + design tokens
│
├── components/             # React components
│   ├── cards/              # Card components (move, sequence, path)
│   ├── layout/             # Layout components (header, nav, container)
│   ├── providers/          # Context providers (theme, query)
│   ├── ui/                 # Base UI components
│   ├── video-player/       # Video player with controls
│   └── audio-layer/        # Ambient audio player
│
├── data/                   # Static content data
│   ├── moves.ts            # Tai Chi move definitions
│   ├── sequences.ts        # Sequence definitions
│   ├── learning-paths.ts   # Learning path definitions
│   └── audio-tracks.ts     # Audio track definitions
│
├── db/                     # Database layer
│   ├── index.ts            # Drizzle client
│   └── schema.ts           # Database schema
│
├── lib/                    # Utilities and helpers
│   ├── constants.ts        # App constants
│   ├── utils.ts            # Utility functions
│   └── validations.ts      # Zod schemas
│
├── store/                  # Zustand state management
│   └── app-store.ts        # Global app state
│
├── styles/                 # Design system
│   └── tokens.ts           # Design tokens
│
└── types/                  # TypeScript types
    └── index.ts            # Type definitions
```

## Data Flow

### Video Playback
```
User taps Play
    │
    ▼
VideoPlayer component
    │
    ├── Load video from CDN/cache
    │
    ├── Sync with AudioLayer
    │       │
    │       └── Play selected ambient track
    │
    └── Update progress via Zustand
            │
            └── Persist to localStorage
```

### Practice Session
```
User starts timed session
    │
    ▼
SessionTimerStore initialized
    │
    ├── Load sequence moves
    │
    ├── Start timer
    │
    ├── For each move:
    │       │
    │       ├── Play video
    │       │
    │       ├── Show breathing cues
    │       │
    │       └── Auto-advance on complete
    │
    └── Session complete
            │
            └── Save to database
```

## Component Hierarchy

```
RootLayout
├── QueryProvider (TanStack Query)
└── ThemeProvider (Theme context)
    ├── Header (Desktop nav)
    ├── Page Content
    │   ├── PageContainer
    │   │   ├── PageHeader
    │   │   └── Sections
    │   │       └── Cards / Components
    │   └── VideoPlayer (when playing)
    │       └── AudioLayer
    └── MobileNav (Mobile bottom nav)
```

## State Management

### Global State (Zustand)
- `theme`: dark | light
- `playbackSpeed`: 0.5 | 0.75 | 1 | 1.25 | 1.5
- `selectedAudioTrackId`: string
- `audioVolume`: number
- `isLooping`: boolean
- `analyticsEnabled`: boolean

### Session State (Zustand)
- `isPlaying`: boolean
- `currentTime`: number
- `controlsVisible`: boolean
- `currentMoveIndex`: number

### Server State (PostgreSQL via Drizzle)
- User progress records
- Favorites
- Download records
- Feedback submissions
- Practice session history

## Security Considerations

1. **No authentication** - Reduces attack surface
2. **Local data only** - No PII transmitted
3. **Session IDs** - Random, non-identifiable
4. **Content URLs** - Public CDN, no sensitive assets
5. **API routes** - Health check only, no user data endpoints

## Performance Optimizations

1. **Static content** - Move/sequence data bundled at build time
2. **Image optimization** - Next.js Image component
3. **Code splitting** - Per-route bundles
4. **Video preloading** - Metadata only until play
5. **Audio caching** - Ambient tracks cached after first load
6. **Zustand persist** - Instant hydration on load
