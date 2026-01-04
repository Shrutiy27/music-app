import { NextResponse } from "next/server"

const songs = [
  // English Pop Songs
  { id: 1, title: "Blinding Lights", artist: "The Weeknd", category: "Pop", duration: 200, plays: 2500000 },
  { id: 2, title: "Shape of You", artist: "Ed Sheeran", category: "Pop", duration: 234, plays: 3100000 },
  { id: 3, title: "Levitating", artist: "Dua Lipa", category: "Pop", duration: 203, plays: 2800000 },
  { id: 4, title: "Anti-Hero", artist: "Taylor Swift", category: "Pop", duration: 228, plays: 2600000 },
  { id: 5, title: "As It Was", artist: "Harry Styles", category: "Pop", duration: 167, plays: 2900000 },

  // Electronic
  { id: 6, title: "Titanium", artist: "David Guetta ft. Sia", category: "Electronic", duration: 244, plays: 1800000 },
  { id: 7, title: "Wake Me Up", artist: "Avicii", category: "Electronic", duration: 267, plays: 2200000 },
  { id: 8, title: "Clarity", artist: "Zedd ft. Foxes", category: "Electronic", duration: 240, plays: 1600000 },
  { id: 9, title: "Animals", artist: "Martin Garrix", category: "Electronic", duration: 285, plays: 1900000 },
  {
    id: 10,
    title: "Don't You Worry Child",
    artist: "Swedish House Mafia",
    category: "Electronic",
    duration: 268,
    plays: 1700000,
  },

  // Hip-Hop
  { id: 11, title: "God's Plan", artist: "Drake", category: "Hip-Hop", duration: 239, plays: 2700000 },
  { id: 12, title: "HUMBLE", artist: "Kendrick Lamar", category: "Hip-Hop", duration: 207, plays: 1950000 },
  { id: 13, title: "Hotline Bling", artist: "Drake", category: "Hip-Hop", duration: 267, plays: 2400000 },
  { id: 14, title: "Old Town Road", artist: "Lil Nas X", category: "Hip-Hop", duration: 137, plays: 2100000 },
  { id: 15, title: "In Da Club", artist: "50 Cent", category: "Hip-Hop", duration: 237, plays: 1800000 },

  // Rock
  { id: 16, title: "Smells Like Teen Spirit", artist: "Nirvana", category: "Rock", duration: 301, plays: 950000 },
  { id: 17, title: "Imagine", artist: "John Lennon", category: "Rock", duration: 183, plays: 1100000 },
  { id: 18, title: "Comfortably Numb", artist: "Pink Floyd", category: "Rock", duration: 384, plays: 850000 },
  { id: 19, title: "Hotel California", artist: "Eagles", category: "Rock", duration: 391, plays: 1050000 },
  { id: 20, title: "Stairway to Heaven", artist: "Led Zeppelin", category: "Rock", duration: 482, plays: 920000 },

  // Jazz
  { id: 21, title: "Autumn Leaves", artist: "Bill Evans", category: "Jazz", duration: 280, plays: 450000 },
  { id: 22, title: "Take Five", artist: "Dave Brubeck", category: "Jazz", duration: 340, plays: 520000 },
  { id: 23, title: "Girl from Ipanema", artist: "João Gilberto", category: "Jazz", duration: 244, plays: 380000 },
  { id: 24, title: "Round Midnight", artist: "Thelonious Monk", category: "Jazz", duration: 287, plays: 320000 },
  { id: 25, title: "So What", artist: "Miles Davis", category: "Jazz", duration: 567, plays: 410000 },

  // Hindi Songs
  { id: 26, title: "Tum Mere Ho", artist: "Arijit Singh", category: "Hindi", duration: 270, plays: 3200000 },
  { id: 27, title: "Raatan Lambiyan", artist: "Jubin Nautiyal", category: "Hindi", duration: 245, plays: 2900000 },
  { id: 28, title: "Baarish Ban Jaana", artist: "Payal Dev", category: "Hindi", duration: 215, plays: 2700000 },
  { id: 29, title: "Dilbar", artist: "Neha Kakkar", category: "Hindi", duration: 197, plays: 2500000 },
  { id: 30, title: "Khayaal Rakhna Mera", artist: "Atif Aslam", category: "Hindi", duration: 240, plays: 2300000 },
  { id: 31, title: "Main Tera Dhadkan", artist: "Shreya Ghoshal", category: "Hindi", duration: 258, plays: 2100000 },
  { id: 32, title: "Chaleya", artist: "Arijit Singh", category: "Hindi", duration: 268, plays: 2800000 },
  { id: 33, title: "Kesariya", artist: "Arijit Singh", category: "Hindi", duration: 234, plays: 3100000 },
  { id: 34, title: "Tera Fitoor", artist: "Arijit Singh", category: "Hindi", duration: 281, plays: 1900000 },
  { id: 35, title: "Kabira", artist: "Arijit Singh", category: "Hindi", duration: 243, plays: 2200000 },

  // Marathi Songs
  { id: 36, title: "Marathi Maza", artist: "Ajay Atul", category: "Marathi", duration: 256, plays: 1200000 },
  { id: 37, title: "Tera Mera Saath", artist: "Mahesh Kale", category: "Marathi", duration: 278, plays: 980000 },
  { id: 38, title: "Sandhyakali", artist: "Shankar Mahadevan", category: "Marathi", duration: 264, plays: 850000 },
  { id: 39, title: "Jai Bhim Jai Bhim", artist: "Raj Barman", category: "Marathi", duration: 245, plays: 1100000 },
  { id: 40, title: "Powada Marathi", artist: "Traditional", category: "Marathi", duration: 320, plays: 650000 },
  { id: 41, title: "Dandgeet Marathi", artist: "Sukhwinder Singh", category: "Marathi", duration: 287, plays: 920000 },
  {
    id: 42,
    title: "Vitthal Vitthal",
    artist: "Ganesh Prasad Saswalhkar",
    category: "Marathi",
    duration: 299,
    plays: 1050000,
  },
  { id: 43, title: "Ek Diwali Udyala", artist: "Shreya Ghoshal", category: "Marathi", duration: 236, plays: 890000 },
  {
    id: 44,
    title: "Mor Ranga",
    artist: "Arijit Singh & Shreya Ghoshal",
    category: "Marathi",
    duration: 268,
    plays: 1350000,
  },

  // EDM
  { id: 45, title: "Scary Monsters", artist: "Skrillex", category: "EDM", duration: 310, plays: 1400000 },
  { id: 46, title: "The Beginning", artist: "Audien", category: "EDM", duration: 245, plays: 980000 },
  { id: 47, title: "High", artist: "Kygo", category: "EDM", duration: 244, plays: 1200000 },
  { id: 48, title: "Radiation", artist: "Chvrches", category: "EDM", duration: 231, plays: 890000 },
  { id: 49, title: "Alone", artist: "Alan Walker", category: "EDM", duration: 189, plays: 2100000 },
  { id: 50, title: "Alone Part II", artist: "Alan Walker", category: "EDM", duration: 216, plays: 1800000 },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const search = searchParams.get("search")?.toLowerCase()

  let filtered = songs

  if (category && category !== "All") {
    filtered = filtered.filter((song) => song.category === category)
  }

  if (search) {
    filtered = filtered.filter(
      (song) => song.title.toLowerCase().includes(search) || song.artist.toLowerCase().includes(search),
    )
  }

  return NextResponse.json(filtered)
}
