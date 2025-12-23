import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './Characters.css'

const Characters = () => {
  const [selectedCharacter, setSelectedCharacter] = useState(null)

  const characters = [
    {
      id: 1,
      name: 'Eleven',
      realName: 'Jane Hopper',
      description: 'A girl with psychokinetic abilities who escaped from Hawkins Laboratory. Her powers are the key to closing the gate to the Upside Down.',
      power: 'Telekinesis & Mind Control',
      quote: 'Friends don\'t lie.',
      image: '/characters/eleven.jpg'
    },
    {
      id: 2,
      name: 'Mike Wheeler',
      realName: 'Michael Wheeler',
      description: 'The heart of the group and Eleven\'s boyfriend. A natural leader who never gives up on his friends.',
      power: 'Leadership & Strategy',
      quote: 'Crazy together, right?',
      image: '/characters/mike.jpg'
    },
    {
      id: 3,
      name: 'Dustin Henderson',
      realName: 'Dustin Henderson',
      description: 'The smartest member of the party with a love for science and Steve Harrington. His positivity keeps everyone going.',
      power: 'Intelligence & Science',
      quote: 'She\'s our friend and she\'s crazy!',
      image: '/characters/dustin.jpg'
    },
    {
      id: 4,
      name: 'Lucas Sinclair',
      realName: 'Lucas Sinclair',
      description: 'The pragmatic and protective friend who always keeps it real. His courage saved the group countless times.',
      power: 'Marksmanship & Combat',
      quote: 'We have a lot of rules in our party.',
      image: '/characters/lucas.jpg'
    },
    {
      id: 5,
      name: 'Will Byers',
      realName: 'William Byers',
      description: 'The boy who survived the Upside Down. His connection to the Mind Flayer makes him crucial to defeating it.',
      power: 'True Sight & Connection',
      quote: 'He likes it cold.',
      image: '/characters/will.jpg'
    },
    {
      id: 6,
      name: 'Max Mayfield',
      realName: 'Maxine Mayfield',
      description: 'The skateboarding new kid who proved herself as a fearless member of the party.',
      power: 'Courage & Determination',
      quote: 'I dump your ass.',
      image: '/characters/max.jpg'
    },
    {
      id: 7,
      name: 'Steve Harrington',
      realName: 'Steve Harrington',
      description: 'From popular kid to monster fighter. The best babysitter in Hawkins with legendary hair.',
      power: 'Combat & Protection',
      quote: 'I\'m a pretty damn good babysitter.',
      image: '/characters/steve.jpg'
    },
    {
      id: 8,
      name: 'Nancy Wheeler',
      realName: 'Nancy Wheeler',
      description: 'Determined journalist and monster hunter. She never stops fighting for justice and truth.',
      power: 'Investigation & Firearms',
      quote: 'Barb was my best friend.',
      image: '/characters/nancy.jpg'
    }
  ]

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12
      }
    }
  }

  const modal = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 25
      }
    }
  }

  return (
    <div className="characters-section" id="characters">
      <motion.div 
        className="characters-header"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="section-title">THE PARTY</h1>
        <p className="section-subtitle">The brave souls who fight the darkness</p>
      </motion.div>

      <motion.div 
        className="characters-grid"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {characters.map((character) => (
          <motion.div
            key={character.id}
            className="character-card"
            variants={item}
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              transition: { duration: 0.3 }
            }}
            onClick={() => setSelectedCharacter(character)}
          >
            <div className="character-glow"></div>
            <div className="character-image">
              <img 
                src={character.image} 
                alt={character.name}
                className="character-photo"
              />
              <div className="character-overlay">
                <div className="character-number">{String(character.id).padStart(2, '0')}</div>
                <h3 className="character-name">{character.name}</h3>
              </div>
            </div>
            <div className="character-info">
              <p className="character-power">{character.power}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Character Modal */}
      {selectedCharacter && (
        <motion.div 
          className="character-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedCharacter(null)}
        >
          <motion.div 
            className="character-modal"
            variants={modal}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={() => setSelectedCharacter(null)}>
              ✕
            </button>
            <div className="modal-content">
              <div className="modal-image">
                <img 
                  src={selectedCharacter.image} 
                  alt={selectedCharacter.name}
                  className="modal-photo"
                />
              </div>
              <div className="modal-header">
                <h2>{selectedCharacter.name}</h2>
                <p className="modal-realname">{selectedCharacter.realName}</p>
              </div>
              <div className="modal-body">
                <div className="modal-power">
                  <span className="power-label">ABILITY:</span>
                  <span className="power-value">{selectedCharacter.power}</span>
                </div>
                <p className="modal-description">{selectedCharacter.description}</p>
                <blockquote className="modal-quote">
                  "{selectedCharacter.quote}"
                </blockquote>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default Characters
