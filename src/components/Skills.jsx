'use client'
import styles from './skills.module.css'
import { motion } from 'framer-motion'
import { FaReact, FaNodeJs, FaAws, FaDatabase, FaCode, FaTools, FaBrain } from 'react-icons/fa'
import { Sparkles } from 'lucide-react'

const skillsData = [
  {
    category: 'AI & Generative AI',
    icon: <FaBrain />,
    isFeatured: true,
    skills: [
      'LangChain',
      'OpenAI APIs',
      'RAG Pipelines',
      'Agentic Workflows',
      'Vector DBs (Chroma/Pinecone)',
      'PyTorch',
      'Prompt Engineering',
      'LlamaIndex',
      'Fine-tuning (LoRA)',
      'Hugging Face',
      'LLM Evaluation',
    ],
  },
  {
    category: 'Languages',
    icon: <FaCode />,
    skills: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'C/C++', 'SQL', 'HTML5/CSS3'],
  },
  {
    category: 'Frontend Development',
    icon: <FaReact />,
    skills: ['React.js', 'Next.js 15', 'Redux Toolkit', 'Tailwind CSS', 'Framer Motion', 'Shadcn/UI'],
  },
  {
    category: 'Backend & Database',
    icon: <FaNodeJs />,
    skills: ['Node.js', 'Express.js', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Redis', 'Socket.io'],
  },
  {
    category: 'Cloud & DevOps',
    icon: <FaAws />,
    skills: ['AWS (EC2, S3)', 'Docker', 'CI/CD Pipelines', 'Nginx', 'Git / GitHub', 'Linux / Bash'],
  },
  {
    category: 'System Architecture',
    icon: <FaDatabase />,
    skills: ['RESTful APIs', 'Microservices', 'RBAC Security', 'Scalable Backend', 'JWT Auth'],
  },
  {
    category: 'Tools & Utilities',
    icon: <FaTools />,
    skills: ['Postman', 'Cloudinary', 'Razorpay', 'Jupyter Notebook', 'Judge0 CE', 'VS Code'],
  },
]

export default function Skills() {
  return (
    <section className={styles.section} id="skills">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className={styles.aiHeaderTag}>
            <Sparkles size={14} />
            <span>AI &amp; Engineering Core</span>
          </div>
          <h2 className="sectionHeading">Technical Stack &amp; AI Capabilities</h2>
          <p className="sectionSubheading">
            State-of-the-art AI frameworks, full-stack web technologies, and cloud tools I specialize in
          </p>
        </motion.div>

        <div className={styles.grid}>
          {skillsData.map((cat, index) => (
            <motion.div
              key={index}
              className={`${styles.card} ${cat.isFeatured ? styles.featuredCard : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <div className={styles.cardHeader}>
                <span className={`${styles.cardIcon} ${cat.isFeatured ? styles.featuredIcon : ''}`}>
                  {cat.icon}
                </span>
                <h3 className={styles.cardTitle}>{cat.category}</h3>
                {cat.isFeatured && <span className={styles.topBadge}>Core Focus</span>}
              </div>
              <div className={styles.skillList}>
                {cat.skills.map((skill, i) => (
                  <span
                    key={i}
                    className={`${styles.skillTag} ${cat.isFeatured ? styles.featuredTag : ''}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
