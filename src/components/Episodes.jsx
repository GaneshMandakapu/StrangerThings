import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Episodes.css'

const Episodes = () => {
  const [selectedSeason, setSelectedSeason] = useState(1)

  const seasons = {
    1: {
      title: 'Season 1: The Vanishing of Will Byers',
      year: '2016',
      episodes: [
        { num: 1, title: 'The Vanishing of Will Byers', desc: 'On his way home from a friend\'s house, young Will sees something terrifying.' },
        { num: 2, title: 'The Weirdo on Maple Street', desc: 'Lucas, Mike and Dustin try to talk to the girl they found in the woods.' },
        { num: 3, title: 'Holly, Jolly', desc: 'An increasingly concerned Nancy looks for Barb and finds out what Jonathan\'s been up to.' },
        { num: 4, title: 'The Body', desc: 'Refusing to believe Will is dead, Joyce tries to connect with her son.' },
        { num: 5, title: 'The Flea and the Acrobat', desc: 'Hopper breaks into the lab while Nancy and Jonathan confront the force behind Will\'s disappearance.' },
        { num: 6, title: 'The Monster', desc: 'Nancy and Jonathan swap conspiracy theories with a new ally as Eleven searches for someone from her past.' },
        { num: 7, title: 'The Bathtub', desc: 'Eleven struggles to reach Will, while Lucas warns that "bad men are coming."' },
        { num: 8, title: 'The Upside Down', desc: 'Dr. Brenner holds Hopper and Joyce for questioning while the boys wait with Eleven in the gym.' }
      ]
    },
    2: {
      title: 'Season 2: The Mind Flayer',
      year: '2017',
      episodes: [
        { num: 1, title: 'MADMAX', desc: 'As the town preps for Halloween, a high-scoring rival shakes things up at the arcade.' },
        { num: 2, title: 'Trick or Treat, Freak', desc: 'After Will sees something terrible on trick-or-treat night, Mike wonders whether Eleven is still out there.' },
        { num: 3, title: 'The Pollywog', desc: 'Dustin adopts a strange new pet, and Eleven grows increasingly impatient.' },
        { num: 4, title: 'Will the Wise', desc: 'An ailing Will opens up to Joyce -- with disturbing results.' },
        { num: 5, title: 'Dig Dug', desc: 'Nancy and Jonathan swap conspiracy theories with a new ally.' },
        { num: 6, title: 'The Spy', desc: 'Will\'s connection to a shadowy evil grows stronger, but no one is quite sure how to stop it.' },
        { num: 7, title: 'The Lost Sister', desc: 'Psychic visions draw Eleven to a band of violent outcasts and an angry girl with a shadowy past.' },
        { num: 8, title: 'The Mind Flayer', desc: 'An unlikely hero steps forward when a deadly development puts the Hawkins Lab on lockdown.' },
        { num: 9, title: 'The Gate', desc: 'Eleven makes plans to finish what she started while the survivors turn up the heat on the monstrous force.' }
      ]
    },
    3: {
      title: 'Season 3: The Battle of Starcourt',
      year: '2019',
      episodes: [
        { num: 1, title: 'Suzie, Do You Copy?', desc: 'Summer brings new jobs and budding romance. But the mood shifts when Dustin\'s radio picks up a Russian broadcast.' },
        { num: 2, title: 'The Mall Rats', desc: 'Nancy and Jonathan follow a lead, Steve and Robin sign on to a secret mission, and Max and Eleven go shopping.' },
        { num: 3, title: 'The Case of the Missing Lifeguard', desc: 'With El and Max looking for Billy, Will declares a day without girls. Steve and Dustin go on a stakeout.' },
        { num: 4, title: 'The Sauna Test', desc: 'A code red brings the gang back together to face a frighteningly familiar evil.' },
        { num: 5, title: 'The Flayed', desc: 'Strange surprises lurk inside an old farmhouse and deep beneath the Starcourt Mall.' },
        { num: 6, title: 'E Pluribus Unum', desc: 'Dr. Alexei reveals what the Russians have been building, and Eleven sees where Billy has been.' },
        { num: 7, title: 'The Bite', desc: 'With time running out -- and an assassin close behind -- Hopper\'s crew races back to Hawkins.' },
        { num: 8, title: 'The Battle of Starcourt', desc: 'Terror reigns in the food court when the Mind Flayer comes to collect.' }
      ]
    },
    4: {
      title: 'Season 4: Vecna\'s Curse',
      year: '2022',
      episodes: [
        { num: 1, title: 'The Hellfire Club', desc: 'A spring break trip to California gets complicated after a body is discovered at Hawkins High.' },
        { num: 2, title: 'Vecna\'s Curse', desc: 'A plane brings Mike to California -- and a dead body brings Hawkins to a halt.' },
        { num: 3, title: 'The Monster and the Superhero', desc: 'Murray and Joyce fly to Alaska, and El faces serious consequences.' },
        { num: 4, title: 'Dear Billy', desc: 'Max is in grave danger... and running out of time.' },
        { num: 5, title: 'The Nina Project', desc: 'Owens takes El to Nevada, where she\'s forced to confront her past.' },
        { num: 6, title: 'The Dive', desc: 'Behind the Iron Curtain, a risky rescue mission gets underway.' },
        { num: 7, title: 'The Massacre at Hawkins Lab', desc: 'As Hopper braces to battle a monster, Dustin dissects Vecna\'s motives.' },
        { num: 8, title: 'Papa', desc: 'Nancy has sobering visions, and El passes an important test.' },
        { num: 9, title: 'The Piggyback', desc: 'With selfless hearts and a clash of metal, heroes fight from every corner of the battlefield.' }
      ]
    }
  }

  return (
    <div className="episodes-section" id="episodes">
      <motion.div 
        className="episodes-header"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="section-title">EPISODES</h1>
        <p className="section-subtitle">Journey through the darkness</p>
      </motion.div>

      {/* Season Selector */}
      <div className="season-selector">
        {Object.keys(seasons).map((season) => (
          <motion.button
            key={season}
            className={`season-btn ${selectedSeason === parseInt(season) ? 'active' : ''}`}
            onClick={() => setSelectedSeason(parseInt(season))}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Season {season}
          </motion.button>
        ))}
      </div>

      {/* Season Info */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedSeason}
          className="season-info"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="season-title">{seasons[selectedSeason].title}</h2>
          <p className="season-year">{seasons[selectedSeason].year}</p>
        </motion.div>
      </AnimatePresence>

      {/* Episodes Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`episodes-${selectedSeason}`}
          className="episodes-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {seasons[selectedSeason].episodes.map((episode, index) => (
            <motion.div
              key={episode.num}
              className="episode-card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.03,
                transition: { duration: 0.2 }
              }}
            >
              <div className="episode-number">
                E{String(episode.num).padStart(2, '0')}
              </div>
              <div className="episode-content">
                <h3 className="episode-title">{episode.title}</h3>
                <p className="episode-desc">{episode.desc}</p>
              </div>
              <div className="episode-glow"></div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default Episodes
