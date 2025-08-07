"use client"

import { useState, useEffect, useRef } from "react"
import { Heart, Gift, Music, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function RakhiSurprise() {
  const [messageRevealed, setMessageRevealed] = useState(false)
  const [confetti, setConfetti] = useState(false)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showLightbox, setShowLightbox] = useState(false)

  const audioRef = useRef<HTMLAudioElement>(null)

  const toggleAudio = () => {
    if (!audioRef.current) return

    if (audioPlaying) {
      audioRef.current.pause()
      setAudioPlaying(false)
    } else {
      audioRef.current.play()
      setAudioPlaying(true)
    }
  }

  const memories = [
    { src: "/image1.jpg?height=300&width=400", alt: "Childhood Memories" },
    { src: "/image2.jpg?height=300&width=400", alt: "Childhood Memories" },
    { src: "/image3.jpg?height=300&width=400", alt: "Family moments" },
    { src: "/image4.jpg?height=300&width=400", alt: "New mobile happiness" },
    { src: "/image5.jpg?height=300&width=400", alt: "Card Game" },
    { src: "/image6.jpg?height=300&width=400", alt: "Rakhi Day" },
    { src: "/image7.jpg?height=300&width=400", alt: "Festival day" },
    { src: "/movie.jpg?height=300&width=400", alt: "Movie Time" },
    { src: "/image9.jpg?height=300&width=400", alt: "Chill Day" },
  ]

  const revealMessage = () => {
    setMessageRevealed(true)
    setConfetti(true)
    setTimeout(() => setConfetti(false), 3000)
  }

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index)
    setShowLightbox(true)
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % memories.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + memories.length) % memories.length)
  }

  useEffect(() => {
    if (confetti) {
      const timer = setTimeout(() => setConfetti(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [confetti])

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 relative overflow-hidden">
      {/* Floating Hearts */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {[...Array(6)].map((_, i) => (
          <Heart
            key={i}
            className={`absolute text-pink-300 animate-bounce opacity-60`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
            size={20 + Math.random() * 20}
          />
        ))}
      </div>

      {/* Confetti */}
      {confetti && (
        <div className="fixed inset-0 pointer-events-none z-20">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Header */}
      <header className="text-center py-12 px-4 relative z-10">
        <div className="animate-fade-in-down">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-4">
            Happy Raksha Bandhan! 🎁
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            A special surprise from your forever annoying sister 💖
          </p>
          <div className="flex justify-center space-x-4 text-4xl animate-bounce">
            <span>🎊</span>
            <span>💝</span>
            <span>🎈</span>
            <span>🌟</span>
          </div>
        </div>
      </header>

      {/* Video Section */}
      <section className="max-w-4xl mx-auto px-4 mb-12">
        <Card className="overflow-hidden shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-0">
            <div className="relative">
              <video
                className="w-full h-64 md:h-96 object-cover"
                controls
                poster="/Happy Rakhi.png?height=400&width=800"
              >
                <source src="/Happy Rakhi.mp4" type="video/mp4" />
              </video>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-semibold">
                  Happy Raksha Bandhan, Annayya 💫🤍🎬
                </h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Gallery */}
      <section className="max-w-6xl mx-auto px-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-800">Our Precious Memories 📸</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memories.map((memory, index) => (
            <div
              key={index}
              className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
              onClick={() => openLightbox(index)}
            >
              <Card className="overflow-hidden shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={memory.src || "/placeholder.svg"}
                      alt={memory.alt}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="font-semibold">{memory.alt}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Audio Section */}
      <section className="max-w-2xl mx-auto px-4 mb-12">
        <Card className="shadow-2xl border-0 bg-gradient-to-r from-pink-100 to-purple-100">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800 flex items-center justify-center gap-2">
              <Music className="text-pink-500" /> A Special Message for You 🎧
            </h2>
            <div className="bg-white/80 rounded-full p-6 inline-block shadow-lg">
              <Button
                onClick={toggleAudio}
                className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-full p-4"
                size="lg"
              >
                {audioPlaying ? <Pause size={24} /> : <Play size={24} />}
              </Button>
            </div>
            <p className="mt-4 text-gray-600">Click to play my heartfelt message</p>
            <audio ref={audioRef} className="hidden">
              <source src="/audio.mp3" type="audio/mpeg" />
            </audio>
          </CardContent>
        </Card>
      </section>

      {/* Gift Box */}
      <section className="max-w-2xl mx-auto px-4 mb-12 text-center">
        <div
          className={`cursor-pointer transform transition-all duration-500 ${
            messageRevealed ? "scale-110" : "hover:scale-105"
          }`}
          onClick={revealMessage}
        >
          <div className="relative inline-block">
            <div className="text-8xl md:text-9xl animate-pulse">🎁</div>
            {!messageRevealed && (
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-full px-6 py-2 shadow-lg animate-bounce">
                  <Gift className="mr-2" size={16} />
                  Open Your Surprise!
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Hidden Message */}
      {messageRevealed && (
        <section className="max-w-3xl mx-auto px-4 mb-12 animate-fade-in-up">
          <Card className="shadow-2xl border-0 bg-gradient-to-r from-pink-50 to-purple-50">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">💌 From My Heart to Yours</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full"></div>
              </div>
              <div className="prose prose-lg mx-auto text-gray-700 leading-relaxed">
                <p className="text-lg mb-6"><strong>Dear Annayya,</strong></p>
                <p className="mb-4">
                  On this Raksha Bandhan, I want to pause and thank you — not just as a brother, but as someone who has been a silent guardian in every phase of my life.
                </p>
                <p className="mb-4">
                  You have always protected me, sometimes without saying a word. In your quiet strength, I’ve found courage. In your calm, I’ve found comfort. And in your love, I’ve found a home I can always return to.
                </p>
                <p className="mb-4">
                  I’ve watched you carry responsibilities with so much grace, putting everyone before yourself. Even in the moments when life felt heavy, you stood tall — and you made sure I never felt the weight.
                </p>
                <p className="mb-4">
                  Thank you for being patient with me when I didn’t deserve it. For believing in me when I doubted myself. For showing up, always, in your own way — whether through advice, silence, or just your presence.
                </p>
                <p className="mb-4">
                  You are more than just my brother. You are the quiet prayer behind my strength, the unspoken promise that I’ll never walk alone.
                </p>
                <p className="text-center font-semibold text-pink-600">I’m so proud to call you mine.</p>
                <p className="text-center mt-6 text-sm text-gray-600 italic">
                  With all my love,<br />
                  Your little sister
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Lightbox */}
      {showLightbox && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <Button
              onClick={() => setShowLightbox(false)}
              className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white rounded-full p-2"
            >
              ✕
            </Button>
            <Button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-2"
            >
              ←
            </Button>
            <Button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-2"
            >
              →
            </Button>
            <img
              src={memories[currentImageIndex].src || "/placeholder.svg"}
              alt={memories[currentImageIndex].alt}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-white text-center mt-4 text-lg">{memories[currentImageIndex].alt}</p>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="text-center py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <p className="text-gray-600 mb-4">Made with 💝 for the best brother in the universe</p>
          <div className="flex justify-center space-x-2 text-2xl">
            <span className="animate-pulse">💖</span>
            <span className="animate-pulse" style={{ animationDelay: "0.5s" }}>🌟</span>
            <span className="animate-pulse" style={{ animationDelay: "1s" }}>💖</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
