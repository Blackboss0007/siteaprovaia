import { motion } from 'framer-motion'

const stats = [
  { value: '100k+', label: 'questões analisadas pela IA' },
  { value: '92%', label: 'de assertividade nas previsões' },
  { value: '11k+', label: 'estudantes acompanhando a AprovaIA' },
  { value: '4.9/5', label: 'avaliação média dos usuários' },
]

export function Stats() {
  return (
    <section className="border-y border-white/5 py-20">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-10 px-6 text-center lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div className="font-mono text-3xl font-semibold text-purple-glow sm:text-4xl">
              {s.value}
            </div>
            <div className="mt-2 text-xs text-muted sm:text-sm">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
