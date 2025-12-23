import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import './MusicPlayer.css'

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause()
      setIsPlaying(false)
    } else {
      audioRef.current?.play()
      setIsPlaying(true)
    }
  }

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <>
      {/* Floating Music Button */}
      <motion.button
        className="music-fab"
        onClick={togglePlay}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          rotate: isPlaying ? 360 : 0,
        }}
        transition={{
          rotate: {
            duration: 3,
            repeat: isPlaying ? Infinity : 0,
            ease: 'linear'
          }
        }}
        title={isPlaying ? 'Pause Music' : 'Play Running Up That Hill'}
      >
        {isPlaying ? '⏸️' : '🎵'}
      </motion.button>

      {/* Minimal Now Playing Indicator */}
      {isPlaying && (
        <motion.div
          className="now-playing-indicator"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
        >
          <div className="now-playing-content">
            <motion.div
              className="vinyl-spin"
              animate={{ rotate: 360 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear'
              }}
            >
              💿
            </motion.div>
            <div className="now-playing-info">
              <p className="song-title">Running Up That Hill</p>
              <p className="artist-name">Kate Bush</p>
              <div className="time-display">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src="/kate-bush.mp3"
        preload="metadata"
      />
    </>
  )
}

export default MusicPlayer
