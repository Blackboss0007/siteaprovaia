import { motion } from 'framer-motion'

export function Nav() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-0 z-50 glass border-b border-white/5"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-glow to-purple shadow-glow-sm">
            <span className="font-display text-sm font-bold text-white">A</span>
          </span>
          <span className="font-display text-lg font-semibold text-ink">AprovaIA</span>
        </a>

        <div className="hidden items-center gap-8 font-mono text-xs uppercase tracking-wider text-muted md:flex">
          <a href="#como-funciona" className="transition-colors hover:text-ink">Como funciona</a>
          <a href="#athena" className="transition-colors hover:text-ink">Athena</a>
          <a href="#preco" className="transition-colors hover:text-ink">Preço</a>
          <a href="#faq" className="transition-colors hover:text-ink">FAQ</a>
        </div>
      </div>
    </motion.nav>
  )
}
