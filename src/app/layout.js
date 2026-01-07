import { Inter, Roboto } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-heading' })
const roboto = Roboto({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const metadata = {
  title: 'Ram Mohan Dixit | Full Stack Developer',
  description: 'Senior MERN Stack Developer & Corporate Trainer. Specialized in MongoDB, Express.js, React.js, and Node.js.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${roboto.variable}`}>{children}</body>
    </html>
  )
}
