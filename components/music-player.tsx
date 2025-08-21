"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Volume2, VolumeX, Play, Pause } from "lucide-react"
import { Slider } from "@/components/ui/slider"

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState([0.5])
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    // Auto-play attempt when component mounts
    const playAudio = async () => {
      if (audioRef.current) {
        audioRef.current.volume = volume[0]
        try {
          await audioRef.current.play()
          setIsPlaying(true)
        } catch (error) {
          // Browser blocked autoplay, user needs to interact first
          console.log("Autoplay blocked by browser")
        }
      }
    }

    playAudio()
  }, [])

  const togglePlay = async () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        try {
          await audioRef.current.play()
          setIsPlaying(true)
        } catch (error) {
          console.log("Failed to play audio")
        }
      }
    }
  }

  const handleVolumeChange = (newVolume: number[]) => {
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume[0]
    }
  }

  return (
    <div className="fixed top-4 right-4 z-50">
      {/* Audio element */}
      <audio ref={audioRef} loop preload="auto" className="hidden">
        <source src="/music/music.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-4 flex items-center gap-3 hover:bg-white/95 transition-all duration-300">
        {/* Play/Pause button */}
        <Button
          onClick={togglePlay}
          size="sm"
          variant="ghost"
          className="h-10 w-10 p-0 rounded-full hover:bg-primary/10 hover:scale-110 transition-all duration-300"
        >
          {isPlaying ? <Pause className="h-5 w-5 text-primary" /> : <Play className="h-5 w-5 text-primary" />}
        </Button>

        {/* Volume control */}
        <div className="flex items-center gap-2">
          {volume[0] === 0 ? (
            <VolumeX className="h-4 w-4 text-muted-foreground" />
          ) : (
            <Volume2 className="h-4 w-4 text-primary" />
          )}
          <Slider value={volume} onValueChange={handleVolumeChange} max={1} step={0.1} className="w-20" />
        </div>
      </div>
    </div>
  )
}
