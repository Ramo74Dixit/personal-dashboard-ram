'use client'
import styles from './skills.module.css'
import { motion } from 'framer-motion'
import { FaReact, FaNodeJs, FaAws, FaDatabase } from 'react-icons/fa'
import { SiMongodb } from 'react-icons/si'

const skillsData = [
  {
    category: "Frontend Technologies",
    icon: <FaReact />, 
    skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Redux", "Context API", "Responsive Design"]
  },
  {
    category: "Backend Technologies",
    icon: <FaNodeJs />,
    skills: ["Node.js", "Express.js", "RESTful APIs", "Authentication & Authorization (JWT, OAuth)"]
  },
  {
    category: "Database",
    icon: <SiMongodb />,
    skills: ["MongoDB", "Mongoose", "NoSQL Database Design"]
  },
  {
    category: "DevOps & Cloud",
    icon: <FaAws />,
    skills: ["AWS (EC2, S3)", "Docker", "CI/CD Pipelines", "Git", "GitHub", "Cloudinary", "Razorpay Integration"]
  },
  {
      category: "Tools & Soft Skills",
      icon: <FaDatabase />, // Generic icon
      skills: ["VS Code", "Postman", "npm", "Webpack", "Babel", "Agile/Scrum", "Corporate Training", "Mentorship", "Technical Documentation"] 
  }
]

export default function Skills() {
  return (
    <section className={styles.section} id="skills">
      <div className="container">
        <h2 style={{fontSize: '3rem', marginBottom: '3rem', textAlign: 'center'}}>Technical Skills</h2>
        <div className={styles.grid}>
          {skillsData.map((cat, index) => (
            <motion.div 
              key={index}
              className={styles.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className={styles.categoryTitle}>{cat.icon} {cat.category}</h3>
              <div className={styles.skillList}>
                {cat.skills.map((skill, i) => (
                  <span key={i} className={styles.skillTag}>{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
