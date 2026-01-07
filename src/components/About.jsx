'use client'
import styles from './about.module.css'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className="container">
        <div className={styles.grid}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.heading}>About Me</h2>
            <p className={styles.text}>
              Senior MERN Stack Developer and Corporate Trainer with proven expertise in building scalable, high-performance web applications and mentoring 800+ aspiring developers. Specialized in MongoDB, Express.js, React.js, and Node.js with hands-on experience in AWS deployment, CI/CD pipelines, and Docker containerization. Reduced application load times by 40% through performance optimization.
            </p>
          </motion.div>

          <div className={styles.statGrid}>
             <motion.div 
               className={styles.statCard}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
             >
               <span className={styles.statNumber}>800+</span>
               <span className={styles.statLabel}>Students Mentored</span>
             </motion.div>
             <motion.div 
               className={styles.statCard}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
             >
               <span className={styles.statNumber}>50+</span>
               <span className={styles.statLabel}>Corporate Sessions</span>
             </motion.div>
             <motion.div 
               className={styles.statCard}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3 }}
             >
               <span className={styles.statNumber}>40%</span>
               <span className={styles.statLabel}>Performance Boost</span>
             </motion.div>
             <motion.div 
               className={styles.statCard}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.4 }}
             >
               <span className={styles.statNumber}>3+</span>
               <span className={styles.statLabel}>Years Experience</span>
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
