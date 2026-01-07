'use client'
import styles from './contact.module.css'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa'

export default function Contact() {
  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className={styles.heading}>Let's Connect</h2>
          <p className={styles.text}>
            Looking for a Senior MERN Stack Developer or dedicated Corporate Trainer? 
            Let's discuss how I can contribute to your team's success or your next big project.
          </p>

          <div className={styles.contactInfo}>
            <a href="mailto:ramodixit76@gmail.com" className={styles.item}>
              <FaEnvelope className={styles.icon} />
              ramodixit76@gmail.com
            </a>
            <a href="tel:+917510029715" className={styles.item}>
              <FaPhone className={styles.icon} />
              +91-7510029715
            </a>
          </div>

          <div className={styles.socials}>
            <a href="https://linkedin.com/in/rd82" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
              <FaLinkedin />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
              <FaGithub />
            </a>
          </div>

          <div className={styles.footer}>
            © {new Date().getFullYear()} Ram Mohan Dixit. All rights reserved. • Built with Next.js & Vanilla CSS
          </div>
        </motion.div>
      </div>
    </section>
  )
}
