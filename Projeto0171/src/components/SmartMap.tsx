import { motion } from 'framer-motion'
import { SectionHeading } from './ui/SectionHeading'

const subjects = [
  { name: 'Direito Constitucional', pct: 88 },
  { name: 'Português', pct: 74 },
  { name: 'Raciocínio Lógico', pct: 62 },
  { name: 'Direito Administrativo', pct: 91 },
  { name: 'Informática', pct: 55 },
  { name: 'Atualidades', pct: 68 },
]

export function SmartMap() {
  return (
    <section id="mapa" className="mx-auto max-w-4xl px-6 py-28">
      <SectionHeading
        eyebrow="Mapa Inteligente"
        title="Veja exatamente onde você está — matéria por matéria"
        description="O Mapa Inteligente mostra seu domínio real em cada assunto do edital, atualizado a cada simulado."
      />

      <div className="mt-14 space-y-5">
        {subjects.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
          >
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-ink">{s.name}</span>
              <span className="font-mono text-muted">{s.pct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${s.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.07, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-purple to-purple-glow"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
