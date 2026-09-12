'use client'
import { useState } from 'react'
import styles from './projects.module.css'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaTimes, FaExpand, FaImages } from 'react-icons/fa'
import { Cpu } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Code For Mode — AI-Powered EdTech & Code Execution Platform',
    category: 'Full Stack & AI',
    desc: 'Engineered a scalable full-stack learning platform with dedicated interfaces for admins, trainers, and students. Integrated Judge0 CE API for real-time code execution and automated grading. Built stateless backend with JWT auth handling high concurrent traffic. Implemented real-time batch community chats with Socket.io and YouTube Live API for streaming classes.',
    tags: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Judge0 CE', 'Cloudinary'],
    github: 'https://github.com/Ramo74Dixit/Code-For-Mode-Edtech',
    demo: 'http://koduerpfrontend.onrender.com',
    screenshots: [
      { src: '/codeformodeprojectbanner.png', label: 'Platform Architecture' },
      { src: '/edtech.png', label: 'EdTech Portal' },
      { src: '/image3.png', label: 'Student Analytics' },
    ],
    highlights: [
      'Real-time automated code execution & grading',
      'Live streaming classes with YouTube API integration',
      '50% reduction in server storage with Cloudinary',
    ],
  },
  {
    id: 2,
    title: 'Kodu ERP — Enterprise Management System',
    category: 'Enterprise & AWS',
    desc: 'Designed and deployed a high-concurrency ERP on AWS supporting 100+ active users with 99.9% uptime. Architected 35+ secure RESTful endpoints with JWT auth and fine-grained RBAC. Improved DB query performance by 30% via strategic MongoDB indexing. Reduced storage costs by 60% through Cloudinary API integration.',
    tags: ['MERN Stack', 'AWS EC2/S3', 'Redis', 'Cloudinary', 'JWT', 'RBAC', 'REST APIs'],
    github: 'https://github.com/Ramo74Dixit',
    demo: 'http://koduerpfrontend.onrender.com',
    screenshots: [
      { src: '/KoduErpProjectBanner.png', label: 'System Overview' },
      { src: '/image4.png', label: 'Admin Console' },
    ],
    highlights: [
      '99.9% uptime achieved on AWS EC2',
      '35+ secure RESTful API endpoints',
      '30% query performance optimization',
    ],
  },
  {
    id: 3,
    title: 'AI Agentic RAG System & Intelligent Document Processing',
    category: 'AI / GenAI',
    desc: 'Built AI-powered internal tools using LangChain, OpenAI APIs, and vector databases, cutting manual content-review time by 50%. Designed and shipped custom RAG pipelines and agentic workflows integrated into full-stack web applications.',
    tags: ['Python', 'LangChain', 'OpenAI API', 'Vector DB', 'FastAPI', 'React', 'RAG'],
    github: 'https://github.com/Ramo74Dixit',
    demo: '#',
    screenshots: [
      { src: '/fyntl.png', label: 'RAG Pipeline' },
      { src: '/image1.png', label: 'AI Telemetry' },
      { src: '/image2.png', label: 'Agent Workspace' },
    ],
    highlights: [
      '50% reduction in manual document review time',
      'Multi-stage vector retrieval & re-ranking pipeline',
      'Real-time streaming agent response UI',
    ],
  },
  {
    id: 4,
    title: 'IIT Patna Alumni Connect & Networking Portal',
    category: 'Full Stack',
    desc: 'Full-stack platform built for IIT Patna alumni network featuring secure authentication, mentorship matching, event management, and job portal integration.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'TailwindCSS', 'JWT'],
    github: 'https://github.com/Ramo74Dixit',
    demo: '#',
    screenshots: [
      { src: '/alumni.png', label: 'Alumni Portal' },
    ],
    highlights: [
      'Mentorship matching engine for students & alumni',
      'Secure role-based authentication system',
      'Real-time job board & community discussions',
    ],
  },
]

export default function Projects() {
  const [modalImage, setModalImage] = useState(null)
  // Track active screenshot index for each project by id
  const [activeScreenshots, setActiveScreenshots] = useState({
    1: 0,
    2: 0,
    3: 0,
    4: 0,
  })

  const setScreenshot = (projectId, index) => {
    setActiveScreenshots((prev) => ({ ...prev, [projectId]: index }))
  }

  return (
    <section className={styles.section} id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.sectionBadge}>
            <Cpu size={14} />
            <span>Production Portfolio</span>
          </div>
          <h2 className="sectionHeading">Featured Projects</h2>
          <p className="sectionSubheading">
            Production AI systems, scalable web applications, and enterprise solutions
          </p>
        </motion.div>

        {/* Featured Projects List */}
        <div className={styles.projectList}>
          {projects.map((project, index) => {
            const activeIndex = activeScreenshots[project.id] || 0
            const currentImg = project.screenshots[activeIndex]?.src || project.screenshots[0].src
            const currentLabel = project.screenshots[activeIndex]?.label || project.title

            return (
              <motion.div
                key={project.id}
                className={styles.projectCard}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
              >
                {/* Project Image Container */}
                <div className={styles.projectImageWrapper}>
                  {/* Ambient Blurred Background */}
                  <img
                    src={currentImg}
                    alt=""
                    aria-hidden="true"
                    className={styles.projectImgBg}
                  />
                  {/* Main Uncropped Image */}
                  <img
                    src={currentImg}
                    alt={project.title}
                    className={styles.projectImg}
                    onClick={() => setModalImage({ src: currentImg, title: `${project.title} — ${currentLabel}` })}
                  />
                  <div className={styles.imageOverlay}>
                    <button
                      className={styles.expandBtn}
                      onClick={() => setModalImage({ src: currentImg, title: `${project.title} — ${currentLabel}` })}
                      title="View Fullsize Image"
                    >
                      <FaExpand /> Full Banner Preview
                    </button>
                  </div>

                  {/* Screenshot Thumbnail Switcher (if > 1 screenshot) */}
                  {project.screenshots.length > 1 && (
                    <div className={styles.screenshotSwitcher}>
                      <span className={styles.switcherLabel}>
                        <FaImages size={12} /> Screenshots:
                      </span>
                      <div className={styles.switcherChips}>
                        {project.screenshots.map((s, i) => (
                          <button
                            key={i}
                            className={`${styles.switcherChip} ${
                              activeIndex === i ? styles.switcherChipActive : ''
                            }`}
                            onClick={() => setScreenshot(project.id, i)}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className={styles.projectContent}>
                  <div className={styles.categoryBadge}>{project.category}</div>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.desc}</p>

                  <div className={styles.highlights}>
                    {project.highlights.map((h, i) => (
                      <span key={i} className={styles.highlight}>
                        ✦ {h}
                      </span>
                    ))}
                  </div>

                  <div className={styles.tags}>
                    {project.tags.map((tag, i) => (
                      <span key={i} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className={styles.projectLinks}>
                    {project.github && project.github !== '#' && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.projectLink}
                      >
                        <FaGithub /> Source Code
                      </a>
                    )}
                    {project.demo && project.demo !== '#' && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.projectLinkPrimary}
                      >
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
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
              <div className={styles.modalCaption}>{modalImage.title}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
