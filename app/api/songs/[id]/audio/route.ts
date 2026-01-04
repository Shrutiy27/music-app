import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const songId = Number.parseInt(params.id)

  // Return audio metadata and frequency for Web Audio API
  const audioData = {
    id: songId,
    frequency: 200 + songId * 15, // Different frequency for each song
    duration: 60000, // 1 minute duration in ms
  }

  return NextResponse.json(audioData)
}
