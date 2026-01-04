import { NextResponse } from "next/server"

// In-memory storage for demo (use database in production)
const playlists: Record<
  string,
  {
    id: string
    name: string
    songs: number[]
    createdAt: string
  }
> = {
  "1": {
    id: "1",
    name: "My Favorites",
    songs: [26, 36, 45, 1],
    createdAt: new Date().toISOString(),
  },
  "2": {
    id: "2",
    name: "Workout Mix",
    songs: [11, 45, 49, 5],
    createdAt: new Date().toISOString(),
  },
}

export async function GET() {
  return NextResponse.json(Object.values(playlists))
}

export async function POST(request: Request) {
  const body = await request.json()
  const id = Date.now().toString()

  const newPlaylist = {
    id,
    name: body.name,
    songs: [],
    createdAt: new Date().toISOString(),
  }

  playlists[id] = newPlaylist
  return NextResponse.json(newPlaylist, { status: 201 })
}
