'use client'
import { useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Particles, ParticlesProvider } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa'
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si'
import { ArrowDown, Sparkles, FileText } from 'lucide-react'
import styles from './hero.module.css'

/* ===== Particles wrapper that handles init ===== */
function HeroParticles() {
  const options = useMemo(
    () => ({
      fpsLimit: 60,
      particles: {
        color: { value: ['#7c3aed', '#06b6d4', '#ec4899'] },
        links: {
          color: '#7c3aed',
          distance: 150,
          enable: true,
          opacity: 0.12,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.6,
          direction: 'none',
          outModes: { default: 'bounce' },
        },
        number: {
          density: { enable: true, area: 1000 },
          value: 50,
        },
        opacity: { value: { min: 0.1, max: 0.4 } },
        size: { value: { min: 1, max: 3 } },
      },
      detectRetina: true,
    }),
    []
  )

  return (
    <Particles
      id="heroParticles"
      className={styles.particles}
      options={options}
    />
  )
}

export default function Hero() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine)
  }, [])

  return (
    <section className={styles.hero} id="home">
      {/* Particle Network */}
      <ParticlesProvider init={particlesInit}>
        <HeroParticles />
      </ParticlesProvider>

      {/* Animated gradient orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />
      <div className={styles.orb3} aria-hidden="true" />

      <div className={styles.content}>
        {/* ---- Left: Text ---- */}
        <motion.div
          className={styles.textSide}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div
            className={styles.aiBadge}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Sparkles size={14} className={styles.sparkleIcon} />
            <span>AI Systems &amp; Full-Stack Engineer</span>
          </motion.div>

          <motion.h1
            className={styles.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Ram Mohan
          </motion.h1>

          <motion.div
            className={styles.typeWrapper}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            <span className={styles.typePrefix}>I build </span>
            <TypeAnimation
              sequence={[
                'AI Systems & LLM Agents',
                2200,
                'Full-Stack Web Applications',
                2200,
                'RAG Pipelines & GenAI Solutions',
                2200,
                'High-Concurrency ERP Systems',
                2200,
              ]}
              wrapper="span"
              speed={50}
              className={styles.typeText}
              repeat={Infinity}
            />
          </motion.div>

          <motion.p
            className={styles.bio}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            Full-Stack AI Engineer with 2+ years shipping production MERN apps,
            LLM agents, and RAG pipelines for enterprise &amp; edtech platforms.
            Pursuing M.Tech in AI &amp; Data Science at <strong>IIT Patna</strong>.
          </motion.p>

          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >
            <button
              className={styles.btnPrimary}
              onClick={() =>
                document
                  .getElementById('projects')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Explore AI &amp; Full-Stack Projects
            </button>
            <a
              href="https://drive.google.com/file/d/1wb3OHK_t4zhME9qbpAIgwjhlDRMb-W_I/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnOutline}
            >
              <FileText size={16} /> Resume
            </a>
          </motion.div>

          <motion.div
            className={styles.socials}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <a
              href="https://github.com/ramo74dixit"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub"
              title="GitHub Profile"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/rd82"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn"
              title="LinkedIn Profile"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://www.youtube.com/@codeformode"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialLink} ${styles.youtubeLink}`}
              aria-label="YouTube Channel"
              title="YouTube Channel"
            >
              <FaYoutube />
            </a>
            <a
              href="https://leetcode.com/u/codex_156/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LeetCode"
              title="LeetCode Profile"
            >
              <SiLeetcode />
            </a>
            <a
              href="https://www.geeksforgeeks.org/profile/ramodixit577"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GeeksForGeeks"
              title="GeeksForGeeks Profile"
            >
              <SiGeeksforgeeks />
            </a>
          </motion.div>
        </motion.div>

        {/* ---- Right: Profile Image ---- */}
        <motion.div
          className={styles.imageSide}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        >
          <div className={styles.imageWrapper}>
            <div className={styles.imageRing} aria-hidden="true" />
            <img
              src="/Ram_Mohan.png"
              alt="Ram Mohan — AI & Full Stack Engineer"
              className={styles.profileImage}
            />
            <div className={styles.floatingBadge}>
              <Sparkles size={14} />
              <span>IIT Patna AI Scholar</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span>Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  )
}
