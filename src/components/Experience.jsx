'use client'
import styles from './experience.module.css'
import { motion } from 'framer-motion'

const experiences = [
  {
    role: "MERN Developer cum Trainer",
    company: "AccioJob",
    period: "May 2025 – Present",
    desc: [
      "Developing and deploying full-stack applications using MERN stack, ensuring optimal performance and scalability.",
      "Conducting comprehensive training sessions on JavaScript, React.js, Node.js, and modern web development practices.",
      "Mentoring students on building industry-ready projects and preparing them for technical interviews.",
      "Collaborating with cross-functional teams to design reusable UI components and modular codebases."
    ]
  },
  {
    role: "Full-Stack Developer cum Trainer",
    company: "Kodu - Powered by Dhurina",
    period: "September 2024 – May 2025",
    desc: [
      "Architected and developed robust, scalable web applications using MongoDB, Express.js, React.js, and Node.js.",
      "Delivered interactive training sessions to students on full-stack development and industry best practices.",
      "Mentored students on real-world projects, enhancing practical learning and employability skills.",
      "Implemented RESTful APIs with Node.js and Express.js, ensuring secure and efficient data communication.",
      "Managed version control using Git and followed agile development methodologies for project delivery."
    ]
  },
  {
    role: "MERN Trainer",
    company: "ByteCode IT Solutions",
    period: "March 2023 – August 2024",
    desc: [
      "Trained over 1000 students in MERN stack technologies with hands-on project-based learning approach.",
      "Designed comprehensive curriculum covering MongoDB, Express.js, React.js, and Node.js fundamentals.",
      "Provided practical project experience to enhance students’ industry-ready skills and portfolio.",
      "Achieved high placement success rate by focusing on real-world application development and interview preparation."
    ]
  },
  {
    role: "Web Developer",
    company: "Celebal Technologies",
    period: "May 2024 – October 2024",
    desc: [
      "Developed responsive web applications using modern JavaScript frameworks and libraries.",
      "Collaborated with remote teams to deliver projects within tight deadlines and quality standards."
    ]
  },
  {
    role: "Frontend Developer",
    company: "Fyntl-AI",
    period: "March 2023 – April 2024",
    desc: [
      "Built interactive and responsive user interfaces using React.js and modern frontend technologies.",
      "Optimized frontend performance, resulting in improved user experience and faster load times."
    ]
  },
  {
    role: "Bachelor of Technology in Computer Science",
    company: "Dr. A.P.J. Abdul Kalam Technical University",
    period: "Uttar Pradesh, India",
    desc: [
      "Improved web application performance by 40% through code optimization and efficient database queries.",
      "Successfully mentored 800+ students and conducted 50+ corporate training sessions.",
      "Deployed multiple production-ready applications on AWS with integrated payment gateways (Razorpay).",
      "Served as Campus Ambassador for GeeksforGeeks (June 2022 - March 2024), promoting coding culture."
    ]
  }
]

export default function Experience() {
  return (
    <section className={styles.section} id="experience">
      <div className="container">
        <h2 style={{fontSize: '3rem', marginBottom: '3rem', textAlign: 'center'}}>Experience & Education</h2>
        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              className={styles.item}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={styles.dot}></div>
              <span className={styles.period}>{exp.period}</span>
              <h3 className={styles.role}>{exp.role}</h3>
              <div className={styles.company}>{exp.company}</div>
              <div className={styles.description}>
                <ul>
                  {exp.desc.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
