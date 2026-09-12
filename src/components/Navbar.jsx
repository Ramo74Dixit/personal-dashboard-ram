'use client'
import { useState, useEffect } from 'react'
import styles from './navbar.module.css'
import { FaFileDownload, FaYoutube } from 'react-icons/fa'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Training', href: '#training' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = navItems.map((item) => item.href.slice(1))
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section)
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(section)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const scrollTo = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      const navHeight = 85
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - navHeight
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
    }
  }

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ''}`}>
      <div className={styles.navContent}>
        <div className={styles.logo} onClick={() => scrollTo('#home')}>
          {'<Ram.AI />'}
        </div>

        <ul className={styles.navLinks}>
          {navItems.map((item) => (
            <li key={item.href}>
              <span
                className={`${styles.navLink} ${
                  activeSection === item.href.slice(1) ? styles.navLinkActive : ''
                }`}
                onClick={() => scrollTo(item.href)}
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>

        <div className={styles.navRight}>
          <a
            href="https://www.youtube.com/@codeformode"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ytNavBtn}
            title="YouTube Channel"
          >
            <FaYoutube />
          </a>
          <a
            href="https://drive.google.com/file/d/1wb3OHK_t4zhME9qbpAIgwjhlDRMb-W_I/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.resumeNavBtn}
          >
            <FaFileDownload size={12} /> Resume
          </a>
        </div>

        <button
          className={`${styles.hamburger} ${mobileOpen ? styles.hamburgerOpen : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu overlay */}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ''}`}>
        {navItems.map((item) => (
          <span
            key={item.href}
            className={styles.mobileLink}
            onClick={() => scrollTo(item.href)}
          >
            {item.label}
          </span>
        ))}
        <a
          href="https://www.youtube.com/@codeformode"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mobileYtBtn}
        >
          <FaYoutube /> YouTube Channel
        </a>
        <a
          href="https://drive.google.com/file/d/1wb3OHK_t4zhME9qbpAIgwjhlDRMb-W_I/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mobileResumeBtn}
        >
          <FaFileDownload /> Download Resume
        </a>
      </div>
    </nav>
  )
}
