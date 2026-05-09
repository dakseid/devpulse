'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X, Download, Github } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Home',     href: '/'         },
  { label: 'About',    href: '/#about'    },
  { label: 'Projects', href: '/#projects' },
  { label: 'Contact',  href: '/#contact'  },
]

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand origin-left z-[200]"
      />

      <nav className={cn(
        'fixed top-0 left-0 right-0 z-[100] transition-all duration-300',
        scrolled
          ? 'bg-surface/85 backdrop-blur-md border-b border-surface-border'
          : 'bg-transparent'
      )}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <span className="text-text-primary font-bold text-xl group-hover:text-white transition-colors">
              Dev
            </span>
            <span className="text-brand font-bold text-xl">Pulse</span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm transition-colors duration-200',
                  pathname === link.href
                    ? 'text-brand font-medium'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/dakseid"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-text-primary transition-colors"
              aria-label="GitHub profile"
            >
              <Github size={20} />
            </a>
            <a
              href="/Esaias_Akinyemi_CV.pdf"
              download
              className="flex items-center gap-2 bg-brand hover:bg-brand-dark text-white text-sm font-medium px-5 py-2 rounded-full transition-colors duration-200"
            >
              <Download size={14} />
              Download CV
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-text-secondary hover:text-text-primary transition-colors p-1"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile drawer */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="md:hidden overflow-hidden bg-surface-card border-b border-surface-border"
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-text-secondary hover:text-text-primary transition-colors text-sm py-1"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/Esaias_Akinyemi_CV.pdf"
              download
              className="flex items-center gap-2 text-brand text-sm font-medium py-1"
            >
              <Download size={14} /> Download CV
            </a>
          </div>
        </motion.div>
      </nav>
    </>
  )
}
