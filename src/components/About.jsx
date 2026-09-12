'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './about.module.css'

/* ===== Animated Counter ===== */
function CountUp({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let current = 0
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      current += increment
      if (current >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, end, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const stats = [
  { value: 2, suffix: '+', label: 'Years Shipping Production Apps' },
  { value: 1000, suffix: '+', label: 'Developers Mentored' },
  { value: 40, suffix: '%', label: 'Performance Optimized' },
  { value: 50, suffix: '+', label: 'Corporate Training Sessions' },
]

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="sectionHeading">About Me</h2>
          <p className="sectionSubheading">
            Passionate about building scalable systems and pushing the boundaries
            of what&apos;s possible with AI
          </p>
        </motion.div>

        <div className={styles.grid}>
          {/* Bio Card */}
          <motion.div
            className={styles.bioCard}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className={styles.bioText}>
              I&apos;m a full-stack engineer with{' '}
              <strong>2+ years</strong> of hands-on experience shipping
              production MERN applications and AI/RAG-powered features for
              enterprise and edtech products.
            </p>
            <p className={styles.bioText}>
              Currently pursuing my{' '}
              <strong>M.Tech in AI &amp; Data Science at IIT Patna</strong>, I
              bridge the gap between cutting-edge research and real-world
              engineering. I&apos;ve built AI-powered internal tools using
              LangChain, OpenAI APIs, and vector databases, and architected
              scalable ERP systems serving hundreds of concurrent users.
            </p>
            <p className={styles.bioText}>
              Beyond code, I&apos;ve mentored{' '}
              <strong>1000+ developers</strong> and conducted{' '}
              <strong>50+ corporate training sessions</strong>, helping aspiring
              engineers build industry-ready skills.
            </p>
          </motion.div>

          {/* Stats */}
          <div className={styles.statsGrid}>
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className={styles.statCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
              >
                <span className={styles.statValue}>
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </span>
                <span className={styles.statLabel}>{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
