# SoundWave - Music Streaming Web App

A full-stack music streaming application built with Next.js, featuring a modern audio player, playlist management, and extensive music library with Hindi and Marathi songs.

## Project Structure

```
soundwave/
├── app/
│   ├── page.tsx                 # Main music player interface
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   └── api/
│       ├── songs/
│       │   ├── route.ts         # Get all songs with filtering
│       │   └── [id]/
│       │       └── route.ts     # Get single song
│       ├── playlists/
│       │   ├── route.ts         # CRUD playlists
│       │   └── [id]/
│       │       └── route.ts     # Update/delete playlist
│       └── search/
│           └── route.ts         # Search functionality
├── components/
│   └── ui/                      # shadcn UI components
└── public/                      # Static assets

```

## Features

- 🎵 **50+ Songs** across multiple genres (Pop, Rock, Jazz, Hip-Hop, EDM, Hindi, Marathi, Electronic)
- 🔍 **Search & Filter** by song title, artist, and category
- ❤️ **Favorites System** to save your favorite songs
- ▶️ **Audio Playback** with play/pause, next/previous controls
- 📊 **Real-time Stats** showing total plays and song count
- 🎨 **Modern UI** with gradient designs and responsive layout
- 📱 **Mobile Responsive** design for all devices
- 🎯 **Category Filtering** to browse by genre

## How to Add More Songs

### Method 1: Direct Backend Modification (Easy)

Edit `app/api/songs/route.ts` and add songs to the `songs` array:

```typescript
const songs = [
  // ... existing songs ...
  
  // Add your new song here
  {
    id: 51,
    title: "Your Song Title",
    artist: "Artist Name",
    category: "Category", // e.g., "Hindi", "Marathi", "Pop"
    duration: 240, // in seconds
    plays: 1000000, // play count
  },
  
  // ... more songs ...
]
```

### Method 2: Using API Endpoint (Recommended for Production)

In production, use the POST endpoint to add songs:

```bash
curl -X POST http://localhost:3000/api/songs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Song",
    "artist": "Artist Name",
    "category": "Hindi",
    "duration": 240,
    "plays": 1500000
  }'
```

### Method 3: Database Integration (Best Practice)

For a production app, connect to a database like PostgreSQL/Supabase:

```sql
CREATE TABLE songs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  artist VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  duration INTEGER NOT NULL,
  plays INTEGER DEFAULT 0,
  audio_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO songs (title, artist, category, duration, plays)
VALUES ('Song Title', 'Artist Name', 'Category', 240, 1000000);
```

## Current Song Categories

- **Pop** (5 songs)
- **Electronic** (5 songs)
- **Hip-Hop** (5 songs)
- **Rock** (5 songs)
- **Jazz** (5 songs)
- **Hindi** (10 songs)
- **Marathi** (9 songs)
- **EDM** (6 songs)

**Total: 50 songs**

## API Endpoints

### Get All Songs
```
GET /api/songs
GET /api/songs?category=Hindi
GET /api/songs?search=Arijit
```

Response:
```json
[
  {
    "id": 26,
    "title": "Tum Mere Ho",
    "artist": "Arijit Singh",
    "category": "Hindi",
    "duration": 270,
    "plays": 3200000
  }
]
```

### Get Single Song
```
GET /api/songs/26
```

### Get Playlists
```
GET /api/playlists
```

### Create Playlist
```
POST /api/playlists
Content-Type: application/json

{
  "name": "My Favorite Songs"
}
```

### Add Song to Playlist
```
POST /api/playlists/1/songs
Content-Type: application/json

{
  "songId": 26
}
```

## Adding Real Audio Files

To add actual audio playback instead of Web Audio API tones:

1. **Upload to Supabase Storage or Cloudinary:**
```typescript
const audioUrl = "https://your-storage.com/songs/tum-mere-ho.mp3"

// Update song object
{
  id: 26,
  title: "Tum Mere Ho",
  artist: "Arijit Singh",
  category: "Hindi",
  duration: 270,
  plays: 3200000,
  audioUrl: audioUrl // Add this
}
```

2. **Update Frontend Audio Player:**
```typescript
// In app/page.tsx, replace Web Audio API with HTML5 audio
<audio
  ref={audioRef}
  src={currentSong.audioUrl}
  onEnded={nextSong}
/>

const playSong = (id: number) => {
  setCurrentSongId(id)
  setCurrentTime(0)
  if (audioRef.current) {
    audioRef.current.play()
  }
  setIsPlaying(true)
}
```

## Installation & Setup

```bash
# Clone repository
git clone <your-repo-url>
cd soundwave

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Environment Variables

No environment variables required for basic setup. For production features, add:

```env
NEXT_PUBLIC_API_URL=https://your-api.com
DATABASE_URL=postgresql://...
STORAGE_URL=https://your-storage.com
```

## Technology Stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS, shadcn/ui
- **Backend:** Next.js API Routes, TypeScript
- **Audio:** Web Audio API (Web synthesis) or HTML5 Audio for real files
- **Storage:** In-memory (demo), PostgreSQL/Supabase (production)
- **Deployment:** Vercel

## Future Enhancements

- ✅ Real audio file streaming
- ✅ User authentication
- ✅ Persistent playlist storage (database)
- ✅ Recently played history
- ✅ Advanced search with filters
- ✅ Recommendation engine
- ✅ Offline playback support
- ✅ Social sharing features

## Deployment

### Deploy to Vercel

```bash
# Push to GitHub
git push origin main

# Connect to Vercel
vercel

# Deploy
vercel --prod
```

## Adding Songs - Quick Reference

**Most Common Categories for Indian Songs:**
- Hindi
- Marathi
- Tamil
- Telugu
- Kannada
- Punjabi
- Gujarati

**Example Indian Artists:**
- Arijit Singh
- Shreya Ghoshal
- Ajay Atul
- Mahesh Kale
- Shankar Mahadevan
- Neha Kakkar
- Atif Aslam

## Support

For issues or questions, create an issue on GitHub or check the API documentation above.

---

**Made with ♪ Music Streaming Platform**
