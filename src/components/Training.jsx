'use client'
import { useState } from 'react'
import styles from './training.module.css'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, Users, Award, BookOpen, Sparkles, CheckCircle2, Expand, ShieldCheck, Terminal, Cpu } from 'lucide-react'
import { FaTimes } from 'react-icons/fa'

const stats = [
  { value: '5,000+', label: 'Engineers & Students Mentored' },
  { value: '1,000+', label: 'MERN Engineers Trained @ Geeta Univ.' },
  { value: '500+', label: 'Developers Mentored @ Acciojob' },
  { value: '50+', label: 'Corporate & University Bootcamps' },
]

const expertisePillars = [
  {
    icon: <Sparkles size={24} />,
    title: 'Applied AI & GenAI Systems',
    desc: 'Conducting advanced masterclasses on production RAG pipelines, LLM agents, LangChain orchestration, vector search indexing, and prompt engineering for enterprise AI products.',
    topics: ['LangChain & LlamaIndex', 'RAG Architectures', 'Vector Search (Pinecone/Chroma)', 'Autonomous Agentic Workflows'],
    badge: 'AI Masterclass',
  },
  {
    icon: <Terminal size={24} />,
    title: 'Enterprise MERN & Next.js Architecture',
    desc: 'Architecting structured curricula covering advanced JavaScript, Next.js 15, state management, RBAC security, RESTful microservices, and high-concurrency DB optimization.',
    topics: ['React.js & Next.js 15', 'Node.js & Express Architecture', 'MongoDB Query Optimization', 'Placement Interview Prep'],
    badge: 'Full Stack',
  },
  {
    icon: <Cpu size={24} />,
    title: 'System Design & Algorithm Engineering',
    desc: 'Guiding developers through complex data structures, competitive programming, high-scale system design principles, and mock technical interview evaluations.',
    topics: ['Advanced DSA (C++/Python)', 'Scalable System Architecture', 'Mock Technical Interviews', 'Placement Readiness'],
    badge: 'System Design',
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'DevOps & Cloud Infrastructure',
    desc: 'Leading hands-on sessions on containerization with Docker, AWS cloud deployments (EC2/S3), automated CI/CD pipelines, and web performance optimization.',
    topics: ['AWS Cloud Deployment', 'Docker & Containerization', 'Automated CI/CD Pipelines', 'Performance Optimization (40% Load Boost)'],
    badge: 'DevOps & Cloud',
  },
]

const classroomEvidence = [
  {
    src: '/image3.png',
    title: 'Live Technical Classroom & Real-Time Code Execution',
    subtitle: 'Geeta University & Corporate Bootcamps',
    desc: 'Interactive live lecture sessions with integrated Judge0 code execution engine and real-time student evaluation.',
  },
  {
    src: '/edtech.png',
    title: 'Code For Mode — Custom Learning Management System',
    subtitle: 'EdTech Enterprise Platform',
    desc: 'Proprietary LMS built and deployed for delivering corporate training, assessments, and tracking student coding velocity.',
  },
  {
    src: '/image1.png',
    title: 'Developer Analytics & Telemetry Dashboard',
    subtitle: 'Acciojob Mentorship Program',
    desc: 'Metric-driven tracking of student placement readiness, code review benchmarks, and technical assignment progress.',
  },
  {
    src: '/image2.png',
    title: 'Applied GenAI & Agentic AI Workshop',
    subtitle: 'IIT Patna & Advanced Tech Seminars',
    desc: 'Specialized workshops demonstrating live RAG chatbot creation, vector search, and LLM agent integration.',
  },
]

export default function Training() {
  const [modalImage, setModalImage] = useState(null)

  return (
    <section className={styles.section} id="training">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.sectionBadge}>
            <GraduationCap size={14} />
            <span>Senior Technical Trainer &amp; Tech Lead</span>
          </div>
          <h2 className="sectionHeading">Engineering Leadership &amp; Technical Mentorship</h2>
          <p className="sectionSubheading">
            Architecting industry-aligned engineering curricula, leading high-impact bootcamps, and training <strong>5,000+ developers</strong> for production excellence.
          </p>
        </motion.div>

        {/* Impact Stats Grid */}
        <div className={styles.statsGrid}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className={styles.statCard}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Expertise Pillars */}
        <div className={styles.domainsGrid}>
          {expertisePillars.map((pillar, index) => (
            <motion.div
              key={index}
              className={styles.domainCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <div className={styles.domainHeader}>
                <div className={styles.domainIcon}>{pillar.icon}</div>
                <span className={styles.domainBadge}>{pillar.badge}</span>
              </div>
              <h3 className={styles.domainTitle}>{pillar.title}</h3>
              <p className={styles.domainDesc}>{pillar.desc}</p>
              <div className={styles.topicsList}>
                {pillar.topics.map((t, i) => (
                  <span key={i} className={styles.topicItem}>
                    <CheckCircle2 size={13} className={styles.checkIcon} />
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Training Highlights & Evidence Showcase */}
        <motion.div
          className={styles.trainingGallerySection}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.galleryHeadingGroup}>
            <Users size={20} className={styles.galleryIcon} />
            <div>
              <h3 className={styles.galleryTitle}>Classroom Platforms &amp; Training Environments</h3>
              <p className={styles.gallerySub}>
                Production platforms, code evaluation engines, and learning systems engineered and utilized during mentorship
              </p>
            </div>
          </div>

          <div className={styles.galleryGrid}>
            {classroomEvidence.map((img, index) => (
              <motion.div
                key={index}
                className={styles.galleryCard}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                onClick={() => setModalImage(img)}
              >
                <div className={styles.galleryImgContainer}>
                  <img src={img.src} alt="" aria-hidden="true" className={styles.galleryImgBg} />
                  <img src={img.src} alt={img.title} className={styles.galleryImg} />
                  <div className={styles.imgOverlay}>
                    <Expand size={18} />
                  </div>
                </div>
                <div className={styles.cardMeta}>
                  <span className={styles.cardMetaSub}>{img.subtitle}</span>
                  <h4 className={styles.cardMetaTitle}>{img.title}</h4>
                  <p className={styles.cardMetaDesc}>{img.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {modalImage && (
          <motion.div
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalImage(null)}
          >
            <motion.div
              className={styles.modalContent}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className={styles.closeBtn}
                onClick={() => setModalImage(null)}
                aria-label="Close image preview"
              >
                <FaTimes />
              </button>
              <img src={modalImage.src} alt={modalImage.title} className={styles.modalImg} />
              <div className={styles.modalCaption}>{modalImage.title} &bull; {modalImage.subtitle}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
