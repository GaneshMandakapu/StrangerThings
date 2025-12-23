import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './SoundManager.css'

const SoundManager = () => {
  const [isMuted, setIsMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)
  const hoverSoundRef = useRef(null)
  const clickSoundRef = useRef(null)

  useEffect(() => {
    // Create audio elements
    audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3') // Ambient horror sound
    audioRef.current.loop = true
    audioRef.current.volume = 0.2

    // Hover sound (for buttons and cards)
    hoverSoundRef.current = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjGJ0fPTgjMGHm7A7+OZSA8PVqzn7K5eFgU+ltvy0H4pBSh+zPDglzsJE2S46+adSxELTKXh8bllHQY2jtTxz4Q0Bx1qvPDjnUsOD1Wr5+yvXhYGPJTZ8tJ+KwYogM7v4Jc7CRNltOnomEURCkqi4PK8ahwGNIvU8MyGMAYebsDx5ptLDg9Uq+frr2IVBjuS2PDSfiwGKH/O8N+XPAkSY7Tr55xKDwxOp+Hxt2gbBjiP1PHNhDEHHGu+8OOdSw4PVKzl67BfFwU8lNnx0n4sBSh/z+/emjsKEWKz6+icSQ8LTaXg8bhlHQU2jdTyzYUwBxxqvu/mnEsOEFWs5euwYBUGO5LZ8NJ+LAYof87u4Jc8CBJis+vnnEkPC02k4fG4Zh0FNo/U8s2EMQccab3v5p1LDhBVq+XrsFwWBjuS2fDSfiwFKIDO7+CVPAgSYrPq6J1KEQtNpeHxuGcdBDaN1PLOhTAHHGm88OSdSw8PVavl67BeGQY8ktnw0n4sBSh/zu/glzwIEmKz6+edSQ8LTKXg8bhkHQU2jtPyzYUxBxxpvfDknksOD1Ss5eqwYBYFO5LZ8NJ+KwUogM7v4Jc9CBJhtOronnUQC0yl4PG4Zh0ENozU8c+GMAcdab3w5J5LDg9Tq+XrsFwWBjuT2PDSfiwGKIDN7uCXPQcRYLPq6J9JEAxMpeDxuWYdBDaN1PLOhzEHHGi97+SeTA8PVazl6rBgFQY8k9jwz4YoByh/zu/glzwIEmG06+edSw8LTKPQ8LhoHQU3jtPy0IUwBx1ovfDkoUsOD1Sr5euuYBYFO5LY8NJ+KwUogM7v4JY9BxFhtOnoo0oQC0ul4PG5aB0ENozU8c+FMAcdab3w5J1LDhBUq+brsF0VBTuS2PDSfiwFKIDO7+CWPQgSYrPr6J5JDwxNpeDwuWcdBTaN1PGHx0SLZmlmZ2tvb3R4eHp8fn6DhYaIiYqMj9HS1N3s9/n6+vr5+Pd9+/z7+vn5+PXz7unm3tjU0c7KxcO+ubSuqp+YkYyKhoWDgoKBgICA');
    hoverSoundRef.current.volume = 0.1

    // Click sound
    clickSoundRef.current = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjGJ0fPTgjMGHm7A7+OZSA8PVqzn7K5eFgU+ltvy0H4pBSh+zPDglzsJE2S46+adSxELTKXh8bllHQY2jtTxz4Q0Bx1qvPDjnUsOD1Wr5+yvXhYGPJTZ8tJ+KwYogM7v4Jc7CRNltOnomEURCkqi4PK8ahwGNIvU8MyGMAYebsDx5ptLDg9Uq+frr2IVBjuS2PDSfiwGKH/O8N+XPAkSY7Tr55xKDwxOp+Hxt2gbBjiP1PHNhDEHHGu+8OOdSw4PVKzl67BfFwU8lNnx0n4sBSh/z+/emjsKEWKz6+icSQ8LTaXg8bhlHQU2jdTyzYUwBxxqvu/mnEsOEFWs5euwYBUGO5LZ8NJ+LAYof87u4Jc8CBJis+vnnEkPC02k4fG4Zh0FNo/U8s2EMQccab3v5p1LDhBVq+XrsFwWBjuS2fDSfiwFKIDO7+CVPAgSYrPq6J1KEQtNpeHxuGcdBDaN1PLOhTAHHGm88OSdSw8PVavl67BeGQY8ktnw0n4sBSh/zu/glzwIEmKz6+edSQ8LTKXg8bhkHQU2jtPyzYUxBxxpvfDknksOD1Ss5eqwYBYFO5LZ8NJ+KwUogM7v4Jc9CBJhtOronnUQC0yl4PG4Zh0ENozU8c+GMAcdab3w5J5LDg9Tq+XrsFwWBjuT2PDSfiwGKIDN7uCXPQcRYLPq6J9JEAxMpeDxuWYdBDaN1PLOhzEHHGi97+SeTA8PVazl6rBgFQY8k9jwz4YoByh/zu/glzwIEmG06+edSw8LTKPQ8LhoHQU3jtPy0IUwBx1ovfDkoUsOD1Sr5euuYBYFO5LY8NJ+KwUogM7v4JY9BxFhtOnoo0oQC0ul4PG5aB0ENozU8c+FMAcdab3w5J1LDhBUq+brsF0VBTuS2PDSfiwFKIDO7+CWPQgSYrPr6J5JDwxNpeDwuWcdBTaN1PGHx0SLZmlmZ2tvb3R4eHp8fn6DhYaIiYqMj9HS1N3s9/n6+vr5+Pd9+/z7+vn5+PXz7unm3tjU0c7KxcO+ubSuqp+YkYyKhoWDgoKBgICA');
    clickSoundRef.current.volume = 0.15

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying && !isMuted) {
        audioRef.current.play().catch(() => {
          // Autoplay was prevented, that's okay
        })
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying, isMuted])

  const toggleMute = () => {
    setIsMuted(!isMuted)
    if (!isPlaying && !isMuted) {
      setIsPlaying(true)
    }
  }

  const playHoverSound = () => {
    if (!isMuted && hoverSoundRef.current) {
      hoverSoundRef.current.currentTime = 0
      hoverSoundRef.current.play().catch(() => {})
    }
  }

  const playClickSound = () => {
    if (!isMuted && clickSoundRef.current) {
      clickSoundRef.current.currentTime = 0
      clickSoundRef.current.play().catch(() => {})
    }
  }

  // Add global event listeners for hover and click sounds
  useEffect(() => {
    const handleMouseOver = (e) => {
      if (
        e.target.matches('.character-card, .episode-card, .nav-links li, button, .st-btn, .season-btn')
      ) {
        playHoverSound()
      }
    }

    const handleClick = (e) => {
      if (
        e.target.matches('button, .st-btn, .character-card, .episode-card, .nav-links li, .season-btn')
      ) {
        playClickSound()
      }
    }

    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('click', handleClick)
    }
  }, [isMuted])

  return (
    <motion.div 
      className="sound-manager"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <button 
        className={`sound-toggle ${isMuted ? 'muted' : ''}`}
        onClick={toggleMute}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? '🔇' : '🔊'}
      </button>
      {!isMuted && isPlaying && (
        <motion.div 
          className="sound-wave"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      )}
    </motion.div>
  )
}

export default SoundManager
