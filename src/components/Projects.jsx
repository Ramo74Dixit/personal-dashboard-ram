'use client'
import styles from './projects.module.css'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    title: "Fyntl AI",
    desc: "Built interactive and responsive user interfaces using React.js for Fyntl AI's Business OS. Optimized frontend performance by 40%, resulting in improved user experience and faster load times.",
    tags: ["React.js", "Frontend", "Performance Optimization"],
    github: "#",
    demo: "https://www.fyntl.com/",
    image: "/fyntl.png"
  },
  {
    title: "AlumniConnect WebApp",
    desc: "A professional networking platform for graduates to connect with alumni, explore job opportunities, and access mentorship. Built with React and Tailwind CSS for a modern, responsive user experience.",
    tags: ["React.js", "Tailwind CSS", "Netlify", "Networking"],
    github: "#",
    demo: "http://alumniconnectwebapp.netlify.app",
    image: "/alumni.png"
  },
  {
    title: "EdTech Scalable Platform",
    desc: "Architected a comprehensive platform for student management and course delivery (LMS). Features include batch tracking, assignment submission, and automated notifications.",
    tags: ["MERN Stack", "MongoDB", "Scalability", "Docker"],
    github: "https://github.com/Ramo74Dixit/Code-For-Mode-Edtech",
    demo: "http://koduerpfrontend.onrender.com",
    image: "/edtech.png"
  }
]

export default function Projects() {
  return (
    <section className={styles.section} id="projects">
      <div className="container">
        <h2 style={{fontSize: '3rem', marginBottom: '3rem', textAlign: 'center'}}>Featured Projects</h2>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              className={styles.card}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={styles.imagePlaceholder}>
                 <img src={project.image} alt={project.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              </div>
              <div className={styles.content}>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.desc}>{project.desc}</p>
                <div className={styles.tags}>
                  {project.tags.map((tag, i) => <span key={i} className={styles.tag}>{tag}</span>)}
                </div>
                <div className={styles.links}>
                  {project.github !== "#" && <a href={project.github} className={styles.link} target="_blank" rel="noopener noreferrer"><FaGithub /> Code</a>}
                  <a href={project.demo} className={styles.link} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /> Live Demo</a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
