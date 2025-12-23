import React from 'react'
import './Navbar.css'

const Navbar = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => scrollToSection('home')}>
        STRANGER THINGS
      </div>

      <ul className="nav-links">
        <li onClick={() => scrollToSection('home')}>Home</li>
        <li onClick={() => scrollToSection('characters')}>Characters</li>
        <li onClick={() => scrollToSection('episodes')}>Episodes</li>
        <li onClick={() => window.open('https://www.netflix.com/title/80057281', '_blank')}>
          Watch Now
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
