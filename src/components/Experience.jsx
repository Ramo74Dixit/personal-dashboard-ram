'use client'
import styles from './experience.module.css'
import { motion } from 'framer-motion'
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa'

const experiences = [
  {
    type: 'work',
    role: 'Senior Technical Trainer',
    company: 'Geeta University',
    location: 'Panipat, India',
    period: 'Jan 2026 – Present',
    desc: [
      'Training 1000+ students in MERN Stack (React, Node.js, MongoDB) with industry-level project-based learning.',
      'Designed structured curriculum covering advanced JavaScript, system design, and real-world application development.',
      'Mentored students for technical interviews, improving placement readiness and problem-solving skills.',
      'Led hands-on sessions on full-stack development, API design, and database optimization.',
    ],
  },
  {
    type: 'work',
    role: 'Full Stack Engineer - I',
    company: 'Acciojob',
    location: 'Gurgaon, India',
    period: 'May 2025 – Dec 2025',
    desc: [
      'Engineered scalable MERN applications, optimizing performance and reducing load times by 40%.',
      'Mentored 500+ developers on React, Node.js, and system design best practices.',
      'Architected modular REST APIs and reusable UI components for enterprise-level stability.',
      'Streamlined deployment workflows using Docker, Git, and automated CI/CD pipelines.',
    ],
  },
  {
    type: 'work',
    role: 'Software Engineer (Full Stack & AI)',
    company: 'Kodu - Powered by Dhurina',
    location: 'Hisar, India',
    period: 'Sep 2024 – May 2025',
    desc: [
      'Developed full-stack features and integrated AI-driven modules for enhanced UX.',
      'Optimized MongoDB schemas and RESTful APIs to handle high-concurrency traffic.',
      'Managed end-to-end deployment on AWS and integrated secure payment gateways.',
    ],
  },
  {
    type: 'education',
    role: 'M.Tech in Computer Science (AI & Data Science)',
    company: 'Indian Institute of Technology Patna',
    location: 'Patna, India',
    period: '2026 – 2028',
    desc: [
      'Specializing in Artificial Intelligence, Machine Learning, and Data Science.',
      'Research focus on RAG systems, NLP, LLM agents, and scalable ML pipelines.',
    ],
  },
]

export default function Experience() {
  return (
    <section className={styles.section} id="experience">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="sectionHeading">Experience &amp; Education</h2>
          <p className="sectionSubheading">
            My professional journey building products and mentoring developers
          </p>
        </motion.div>

        <div className={styles.timeline}>
          <div className={styles.timelineLine} aria-hidden="true" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={styles.timelineItem}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <div className={styles.timelineDot}>
                {exp.type === 'education' ? (
                  <FaGraduationCap />
                ) : (
                  <FaBriefcase />
                )}
              </div>

              <div className={styles.timelineCard}>
                <span className={styles.period}>{exp.period}</span>
                <h3 className={styles.role}>{exp.role}</h3>
                <div className={styles.company}>
                  {exp.company} &bull; {exp.location}
                </div>
                <ul className={styles.descList}>
                  {exp.desc.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
