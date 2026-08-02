# ZenFlow — Tai Chi Meditation & Learning

<p align="center">
  <strong>Learn Tai Chi at your own pace with guided video instruction and ambient meditation audio.</strong>
</p>

---

## What is ZenFlow?

ZenFlow is a mobile-first web application for learning Tai Chi through organized video content, ambient meditation audio, and structured movement progressions. Users watch individual Tai Chi move clips and grouped sequences, accompanied by calming background music, to learn form, relax, and achieve mental clarity.

### Who is it for?

- Adults aged 25-65 who want to reduce stress and learn Tai Chi at home
- People seeking flexible, self-paced instruction without fixed class schedules
- Existing practitioners who want structured reference and meditation sessions
- Anyone interested in mindful movement and wellness

### Core Features

- 📚 **Move Library** — Browse individual Tai Chi movements with detailed instruction
- 🎬 **Video Player** — Full-screen playback with speed control and looping
- 🎵 **Ambient Audio** — Flowing water, forest sounds, Tibetan bowls
- 📖 **Sequences** — Curated collections of moves for complete practice
- 🎯 **Learning Paths** — Structured progression for different goals
- ⏱️ **Timed Sessions** — 5, 10, 20, or 30-minute guided practice
- 📊 **Progress Tracking** — Track what you've watched (no account required)
- 🌙 **Dark Mode** — Designed for meditation (dark mode is default)

---

## Quick Start

### Prerequisites

- Node.js 20 or later
- PostgreSQL 15 or later
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/zenflow.git
cd zenflow

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL

# Push database schema
npx drizzle-kit push

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

```bash
# Required
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db

# Optional
NEXT_PUBLIC_POSTHOG_API_KEY=phc_xxx  # For analytics
```

---

## Project Structure

```
src/
├── app/              # Next.js pages and API routes
├── components/       # React components
├── data/             # Static content (moves, sequences, paths)
├── db/               # Database schema and client
├── lib/              # Utilities and constants
├── store/            # Zustand state management
├── styles/           # Design tokens
└── types/            # TypeScript definitions

docs/
├── architecture.md   # System architecture
├── decisions.md      # Technical decisions
└── content-guide.md  # How to add content
```

---

## Adding Your Own Content

The app ships with **placeholder content** for demonstration. Before publishing, replace with your own licensed Tai Chi videos and audio.

### Videos

Edit `src/data/moves.ts`:

```typescript
{
  id: 'move-001',
  name: 'Opening Form',
  videoUrl: 'https://your-cdn.com/opening-form.mp4',
  thumbnailUrl: 'https://your-cdn.com/opening-form-thumb.jpg',
  // ...
}
```

### Audio

Edit `src/data/audio-tracks.ts`:

```typescript
{
  id: 'flowing-water',
  audioUrl: 'https://your-cdn.com/flowing-water.mp3',
  // ...
}
```

See `docs/content-guide.md` for detailed requirements.

---

## Development

```bash
# Start development server
npm run dev

# Type check
npm run typecheck

# Build for production
npm run build

# Start production server
npm run start

# Database schema push
npx drizzle-kit push
```

---

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy

### Other Platforms

The app is a standard Next.js application and can be deployed to:
- AWS Amplify
- Railway
- Render
- Self-hosted with Node.js

---

## Offline Support

ZenFlow is designed for offline use:

1. **PWA Installation** — Users can install the app to their home screen
2. **Content Downloads** — Individual moves/sequences can be downloaded
3. **Persistent Progress** — All data stored locally

The PWA manifest is at `public/manifest.json`.

---

## Design System

### Colors

- **Jade** (#4aa876) — Primary accent, calming green
- **Stone** (#bfa780) — Secondary accent, warm earth tone
- **Background Dark** (#131518) — Deep charcoal (default)
- **Background Light** (#f5f3ef) — Warm off-white

### Animation

All animations are **slow and flowing** to match Tai Chi aesthetics:
- Page transitions: 400ms ease-out
- No spring or bounce animations
- Video controls fade after 3 seconds

### Typography

- Font: Inter (system fallback)
- Generous line height
- Minimum touch targets: 44px

---

## Known Limitations

1. **Demo Content** — All videos/audio are placeholders
2. **No Sync** — Progress is device-local only
3. **No Offline Video** — PWA caching not yet implemented
4. **Single Language** — English only

---

## Troubleshooting

### Video won't play

- Check that the video URL is HTTPS
- Verify the format is MP4 with H.264 codec
- Ensure CORS headers allow your domain

### Database connection fails

```bash
# Check PostgreSQL is running
pg_isready -h localhost -p 5432

# Verify connection string in .env
echo $DATABASE_URL
```

### Build fails

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install
```

### Styles not loading

```bash
# Regenerate Tailwind styles
npm run build
```

---

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run typecheck && npm run build`
5. Submit a pull request

---

## License

MIT License. See LICENSE file.

**Note:** The app structure and code are MIT licensed. Video and audio content must be separately licensed.

---

## Credits

- **Placeholder Videos:** Pexels (royalty-free)
- **Placeholder Audio:** Freesound.org (Creative Commons)
- **Icons:** Lucide React
- **UI Framework:** Next.js, Tailwind CSS

---

<p align="center">
  <em>Find your flow. Practice Tai Chi.</em>
</p>
