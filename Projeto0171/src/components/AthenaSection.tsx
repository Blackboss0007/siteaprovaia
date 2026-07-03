import { motion } from 'framer-motion'
import { Sparkles, MessageCircle, BookOpenCheck } from 'lucide-react'

const features = [
  { icon: MessageCircle, text: 'Tira dúvidas de qualquer matéria, a qualquer hora' },
  { icon: BookOpenCheck, text: 'Explica questões comentadas passo a passo' },
  { icon: Sparkles, text: 'Aprende com seu ritmo e ajusta o plano sozinha' },
]

export function AthenaSection() {
  return (
    <section id="athena" className="relative overflow-hidden border-y border-white/5 bg-card/40 px-6 py-28">
      <div className="mx-auto grid max-w-5xl items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-purple-glow">
            Sua mentora de IA
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Conheça a Athena
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Athena é a inteligência artificial da AprovaIA — treinada pra pensar como um mentor
            experiente. Ela não só aponta o que estudar, ela estuda junto com você.
          </p>

          <ul className="mt-8 space-y-4">
            {features.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-purple/15">
                  <Icon className="h-4 w-4 text-purple-glow" />
                </span>
                <span className="text-sm text-muted sm:text-base">{text}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80"
        >
          <div className="absolute inset-0 animate-pulse-soft rounded-full bg-purple-glow/25 blur-3xl" />
          <div className="absolute inset-6 rounded-full border border-purple-glow/20 animate-spin-slow" />
          <div className="absolute inset-14 rounded-full border border-white/10 animate-spin-reverse" />
          <div className="glass relative flex h-32 w-32 items-center justify-center rounded-full border border-white/10 shadow-glow">
            <Sparkles className="h-10 w-10 text-purple-glow" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
