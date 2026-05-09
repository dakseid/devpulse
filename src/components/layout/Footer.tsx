import { Github, ExternalLink } from 'lucide-react'
export default function Footer() {
  return (
    <footer className="border-t border-surface-border mt-24 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-text-muted text-sm">
          Built by{' '}
          <a
            href="https://github.com/dakseid"
            className="text-brand hover:text-brand-light transition-colors"
          >
            Esaias Akinyemi
          </a>
          {' '}· DevPulse
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/dakseid/devpulse"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-text-muted hover:text-text-primary transition-colors text-sm"
          >
            <Github size={14} /> Source
          </a>
          <a
            href="https://esaias.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-text-muted hover:text-brand-light transition-colors text-sm"
          >
            <ExternalLink size={14} /> Portfolio
          </a>
        </div>
      </div>
    </footer>
  )
}
