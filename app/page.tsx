"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, SkipBack, SkipForward, Heart, Search, Music, Clock, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface Song {
  id: number
  title: string
  artist: string
  category: string
  duration: number
  plays: number
}

export default function Home() {
  const [songs, setSongs] = useState<Song[]>([])
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([])
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSongId, setCurrentSongId] = useState(1)
  const [favorites, setFavorites] = useState<number[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentTime, setCurrentTime] = useState(0)
  const [loading, setLoading] = useState(true)
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorRef = useRef<OscillatorNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const response = await fetch("/api/songs")
        const data = await response.json()
        setSongs(data)
        setFilteredSongs(data)
        setLoading(false)
      } catch (error) {
        console.error("Error fetching songs:", error)
        setLoading(false)
      }
    }
    fetchSongs()
  }, [])

  const currentSong = songs.find((s) => s.id === currentSongId) || songs[0]
  const categories = ["All", ...Array.from(new Set(songs.map((s) => s.category)))]

  useEffect(() => {
    let filtered = songs
    if (selectedCategory !== "All") {
      filtered = filtered.filter((song) => song.category === selectedCategory)
    }
    if (searchQuery) {
      filtered = filtered.filter(
        (song) =>
          song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          song.artist.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }
    setFilteredSongs(filtered)
  }, [searchQuery, selectedCategory, songs])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]))
  }

  const initializeAudio = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
    const audioContext = audioContextRef.current

    if (audioContext.state === "suspended") {
      audioContext.resume()
    }

    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop()
      } catch (e) {
        // Already stopped
      }
    }

    const oscillator = audioContext.createOscillator()
    const gain = audioContext.createGain()

    oscillator.connect(gain)
    gain.connect(audioContext.destination)

    oscillator.frequency.value = 200 + currentSongId * 75 + Math.random() * 100
    oscillator.type = "sine"

    gain.gain.value = 0.05

    oscillator.start()
    oscillatorRef.current = oscillator
    gainRef.current = gain
  }

  const stopAudio = () => {
    if (oscillatorRef.current && audioContextRef.current) {
      try {
        oscillatorRef.current.stop()
      } catch (e) {
        // Already stopped
      }
    }
    oscillatorRef.current = null
    gainRef.current = null
  }

  const playSong = (id: number) => {
    stopAudio()
    setCurrentSongId(id)
    setCurrentTime(0)
    setIsPlaying(true)
  }

  const nextSong = () => {
    if (filteredSongs.length === 0) return
    const currentIndex = filteredSongs.findIndex((s) => s.id === currentSongId)
    const nextIndex = (currentIndex + 1) % filteredSongs.length
    playSong(filteredSongs[nextIndex].id)
  }

  const prevSong = () => {
    if (filteredSongs.length === 0) return
    const currentIndex = filteredSongs.findIndex((s) => s.id === currentSongId)
    const prevIndex = currentIndex === 0 ? filteredSongs.length - 1 : currentIndex - 1
    playSong(filteredSongs[prevIndex].id)
  }

  useEffect(() => {
    if (isPlaying && currentSong) {
      initializeAudio()

      const interval = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 1
          if (newTime >= currentSong.duration) {
            stopAudio()
            setIsPlaying(false)
            nextSong()
            return 0
          }
          return newTime
        })
      }, 1000)

      return () => clearInterval(interval)
    } else {
      stopAudio()
    }
  }, [isPlaying, currentSongId])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const progress = currentSong ? (currentTime / currentSong.duration) * 100 : 0

  const getGradientColor = (id: number) => {
    const colors = [
      "from-purple-600 to-pink-600",
      "from-cyan-600 to-blue-600",
      "from-orange-600 to-red-600",
      "from-rose-600 to-pink-600",
      "from-yellow-600 to-orange-600",
      "from-teal-600 to-cyan-600",
      "from-indigo-600 to-purple-600",
      "from-green-600 to-emerald-600",
      "from-violet-600 to-purple-600",
      "from-amber-600 to-orange-600",
    ]
    return colors[id % colors.length]
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <Music className="w-16 h-16 text-purple-400 mx-auto mb-4 animate-pulse" />
          <p className="text-slate-300">Loading your music...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/30 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              ♪
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              SoundWave
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button className="text-slate-300 hover:text-white transition">Discover</button>
            <button className="text-slate-300 hover:text-white transition">Playlists</button>
            <button className="text-slate-300 hover:text-white transition">Favorites ({favorites.length})</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Now Playing Section */}
        {currentSong && (
          <div className="mb-16">
            <div
              className={`bg-gradient-to-br ${getGradientColor(currentSong.id)} rounded-2xl p-12 mb-8 text-white shadow-2xl`}
            >
              <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
                <div className="flex-1">
                  <div className="text-sm font-semibold opacity-90 mb-2">Now Playing</div>
                  <h1 className="text-5xl md:text-6xl font-bold mb-4 text-balance">{currentSong.title}</h1>
                  <p className="text-xl opacity-90 mb-2">{currentSong.artist}</p>
                  <p className="text-sm opacity-75 mb-6">{currentSong.category}</p>
                  <div className="flex items-center gap-4">
                    <Button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="bg-white/20 hover:bg-white/30 text-white rounded-full w-16 h-16 flex items-center justify-center"
                    >
                      {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
                    </Button>
                    <div className="text-sm opacity-75">
                      <div className="font-semibold">{currentSong.plays.toLocaleString()} plays</div>
                      <div className="text-xs">{formatTime(currentSong.duration)}</div>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-64 h-64 bg-white/10 rounded-xl backdrop-blur flex items-center justify-center">
                  <div
                    className={`w-48 h-48 bg-gradient-to-br ${getGradientColor(currentSong.id)} rounded-lg shadow-2xl ${
                      isPlaying ? "animate-pulse" : ""
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6 px-4">
              <div className="bg-slate-800/50 rounded-lg h-1 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-purple-600 to-pink-600 h-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-2 text-xs text-slate-400">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(currentSong.duration)}</span>
              </div>
            </div>

            {/* Player Controls */}
            <div className="flex items-center justify-center gap-8">
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white" onClick={prevSong}>
                <SkipBack size={24} />
              </Button>
              <Button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full w-20 h-20 flex items-center justify-center shadow-lg"
              >
                {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white" onClick={nextSong}>
                <SkipForward size={24} />
              </Button>
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-3 text-slate-400 w-5 h-5" />
            <Input
              placeholder="Search songs or artists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 bg-slate-800/50 border-slate-700 text-white placeholder-slate-400 rounded-lg h-12"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-3 overflow-x-auto pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Songs Grid */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white">Explore Music</h2>
              <p className="text-slate-400 text-sm mt-2">{filteredSongs.length} songs available</p>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <TrendingUp size={20} />
              <span className="text-sm">Most Popular</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSongs.length > 0 ? (
              filteredSongs.map((song) => (
                <Card
                  key={song.id}
                  className={`bg-slate-800/50 border-slate-700/50 hover:border-slate-600 hover:bg-slate-800/70 transition cursor-pointer group overflow-hidden ${
                    currentSongId === song.id ? "border-purple-500 bg-slate-800" : ""
                  }`}
                  onClick={() => playSong(song.id)}
                >
                  <div className="p-6">
                    <div
                      className={`bg-gradient-to-br ${getGradientColor(song.id)} rounded-lg h-40 mb-4 shadow-lg group-hover:shadow-xl transition relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                        <div className="bg-white/20 backdrop-blur rounded-full p-4">
                          <Play size={32} className="text-white fill-white" />
                        </div>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">{song.title}</h3>
                    <p className="text-slate-300 text-sm mb-3">{song.artist}</p>
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{formatTime(song.duration)}</span>
                      </div>
                      <span className="bg-slate-700/50 px-2 py-1 rounded text-xs">{song.category}</span>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
                      <span className="text-xs text-slate-400">{song.plays.toLocaleString()} plays</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleFavorite(song.id)
                        }}
                        className="hover:text-pink-400 transition"
                      >
                        <Heart
                          size={16}
                          fill={favorites.includes(song.id) ? "currentColor" : "none"}
                          className={favorites.includes(song.id) ? "text-pink-400" : ""}
                        />
                      </button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <Music size={48} className="mx-auto text-slate-600 mb-4" />
                <p className="text-slate-400">No songs found. Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30 p-6">
            <div className="text-slate-300 text-sm mb-2">Total Plays</div>
            <div className="text-3xl font-bold text-white">
              {(songs.reduce((sum, s) => sum + s.plays, 0) / 1000000).toFixed(1)}M
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 border-cyan-500/30 p-6">
            <div className="text-slate-300 text-sm mb-2">Songs Available</div>
            <div className="text-3xl font-bold text-white">{songs.length}</div>
          </Card>
          <Card className="bg-gradient-to-br from-orange-600/20 to-red-600/20 border-orange-500/30 p-6">
            <div className="text-slate-300 text-sm mb-2">Your Favorites</div>
            <div className="text-3xl font-bold text-white">{favorites.length}</div>
          </Card>
        </div>
      </div>
    </main>
  )
}
