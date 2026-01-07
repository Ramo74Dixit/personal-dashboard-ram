'use client'
import { motion } from 'framer-motion'
import styles from './hero.module.css'

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <motion.div
        className={styles.heroContent}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className={styles.textContainer}>
          <h1 className={styles.name}>Ram Mohan Dixit</h1>
          <h2 className={styles.role}>Senior MERN Stack Developer & Corporate Trainer</h2>
          <p className={styles.description}>
            Proven expertise in building scalable, high-performance web applications and mentoring 800+ aspiring developers. 
            Specialized in MongoDB, Express.js, React.js, and Node.js with hands-on experience in AWS deployment, CI/CD pipelines, and Docker.
          </p>
          <div className={styles.buttonGroup}>
            <button className={styles.btnPrimary} onClick={() => document.getElementById('projects').scrollIntoView({behavior: 'smooth'})}>
              View Projects
            </button>
            <button className={styles.btnSecondary} onClick={() => document.getElementById('contact').scrollIntoView({behavior: 'smooth'})}>
              Contact Me
            </button>
            <a href="https://drive.google.com/uc?export=download&id=1tL5llJQOTjCfE6YguKDAaaH-PEDFuRVN" className={styles.btnSecondary} style={{textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              Download Resume
            </a>
          </div>
        </div>
        <div className={styles.imageContainer}>
          {/* Using standard img tag for simplicity if next/image is tricky with external paths, but here it is in public so fine. */}
          <img 
            src="/Ram_Mohan.png" 
            alt="Ram Mohan Dixit" 
            className={styles.profileImage} 
          />
        </div>
      </motion.div>
    </section>
  )
}
