'use client'
import styles from './contact.module.css'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaYoutube, FaFileDownload } from 'react-icons/fa'
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si'

export default function Contact() {
  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.heading}>
            Let&apos;s Build AI &amp; Full-Stack Systems{' '}
            <span className={styles.gradientText}>Together</span>
          </h2>
          <p className={styles.subtext}>
            Looking for a Full-Stack Engineer specializing in AI Systems, LLM Agents, and Scalable Cloud Architectures?
            Let&apos;s connect and discuss your next big project!
          </p>

          {/* Contact Cards */}
          <div className={styles.contactCards}>
            <a href="mailto:ramodixit76@gmail.com" className={styles.contactCard}>
              <div className={styles.cardIcon}>
                <FaEnvelope />
              </div>
              <div>
                <span className={styles.cardLabel}>Email</span>
                <span className={styles.cardValue}>ramodixit76@gmail.com</span>
              </div>
            </a>
            <a href="tel:+917510029715" className={styles.contactCard}>
              <div className={styles.cardIcon}>
                <FaPhone />
              </div>
              <div>
                <span className={styles.cardLabel}>Phone</span>
                <span className={styles.cardValue}>+91-7510029715</span>
              </div>
            </a>
          </div>

          {/* Resume Download CTA */}
          <div className={styles.resumeWrapper}>
            <a
              href="https://drive.google.com/file/d/1wb3OHK_t4zhME9qbpAIgwjhlDRMb-W_I/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.resumeBtn}
            >
              <FaFileDownload /> View / Download Official Resume
            </a>
          </div>

          {/* Social Buttons */}
          <div className={styles.socials}>
            <a
              href="https://linkedin.com/in/rd82"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
            >
              <FaLinkedin /> LinkedIn
            </a>
            <a
              href="https://github.com/ramo74dixit"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
            >
              <FaGithub /> GitHub
            </a>
            <a
              href="https://www.youtube.com/@codeformode"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialBtn} ${styles.youtubeBtn}`}
            >
              <FaYoutube /> YouTube Channel
            </a>
            <a
              href="https://leetcode.com/u/codex_156/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
            >
              <SiLeetcode /> LeetCode
            </a>
            <a
              href="https://www.geeksforgeeks.org/profile/ramodixit577"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
            >
              <SiGeeksforgeeks /> GFG
            </a>
          </div>

          {/* Footer */}
          <div className={styles.footer}>
            <div className={styles.footerLine} aria-hidden="true" />
            <p>
              &copy; {new Date().getFullYear()} Ram Mohan &bull; M.Tech AI &amp; DS @ IIT Patna.
              Built with Next.js &amp; Framer Motion.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
