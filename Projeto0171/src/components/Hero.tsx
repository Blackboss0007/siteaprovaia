import { motion } from 'framer-motion'
import { Brain, Database, Target } from 'lucide-react'
import { CtaButton } from './ui/CtaButton'

const chips = [
  { icon: Brain, label: 'IA Preditiva' },
  { icon: Database, label: '+100k questões analisadas' },
  { icon: Target, label: '92% de assertividade' },
]

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-28">
      {/* núcleo orbital — animação original */}
      <div className="relative mb-6 h-64 w-64 sm:h-80 sm:w-80" aria-hidden="true">
        <div className="absolute inset-0 m-auto h-1/2 w-1/2 animate-pulse-soft rounded-full bg-purple-glow/40 blur-2xl" />
        <div className="absolute inset-0 rounded-full border border-white/10" />
        <div className="absolute inset-[14%] animate-spin-slow rounded-full border border-purple-glow/20" />
        <div className="absolute inset-[30%] animate-spin-reverse rounded-full border border-white/10" />
        <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-purple-glow shadow-glow-sm" />
        <span className="absolute bottom-[10%] right-[8%] h-2 w-2 rounded-full bg-white shadow-glow-sm" />
        <span className="absolute bottom-[10%] left-[8%] h-2 w-2 rounded-full bg-purple shadow-glow-sm" />
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="max-w-3xl text-balance text-center font-display text-4xl font-semibold leading-[1.1] sm:text-5xl md:text-6xl"
      >
        A IA que estuda a prova <span className="text-gradient">antes de você.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mt-6 max-w-xl text-balance text-center text-base leading-relaxed text-muted sm:text-lg"
      >
        O primeiro sistema de IA preditiva para concursos, ENEM e OAB que analisa milhares de provas
        anteriores, identifica padrões e mostra exatamente o que estudar.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="mt-10"
      >
        <CtaButton size="lg">Começar agora</CtaButton>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        className="mt-12 flex flex-wrap items-center justify-center gap-3 pb-20"
      >
        {chips.map(({ icon: Icon, label }) => (
          <span
            key={label}
            className="glass flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-muted sm:text-sm"
          >
            <Icon className="h-3.5 w-3.5 text-purple-glow" />
            {label}
          </span>
        ))}
      </motion.div>
    </section>
  )
}
