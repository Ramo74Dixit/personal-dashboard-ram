import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata = {
  title: 'Ram Mohan | Full Stack Engineer & AI Systems Builder',
  description:
    'Full-stack engineer with 2+ years shipping production MERN applications and AI/RAG-powered features. M.Tech in AI & Data Science at IIT Patna.',
  keywords: [
    'Full Stack Developer',
    'AI Engineer',
    'MERN Stack',
    'React',
    'Node.js',
    'IIT Patna',
    'LangChain',
    'RAG',
  ],
  authors: [{ name: 'Ram Mohan' }],
  openGraph: {
    title: 'Ram Mohan | Full Stack Engineer & AI Systems Builder',
    description:
      'Full-stack engineer shipping production MERN + AI/RAG-powered features. IIT Patna M.Tech.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  )
}
