import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'

const testimonials = [
  {
    quote: 'Parei de estudar tudo e comecei a estudar certo. O Mapa Inteligente mudou como eu enxergo meu progresso.',
    name: 'Aluna de concurso público',
  },
  {
    quote: 'Uso com meus alunos de cursinho pra ENEM. Dá pra ver exatamente onde cada um está travado.',
    name: 'Professor de cursinho',
  },
  {
    quote: 'A Athena virou minha companhia de madrugada estudando pra OAB. Responde na hora, sem enrolação.',
    name: 'Estudante de Direito',
  },
]

export function Testimonials() {
  return (
    <section className="border-y border-white/5 bg-card/40 px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Depoimentos" title="Quem estuda com a AprovaIA" />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-white/8 bg-card p-6"
            >
              <Quote className="mb-4 h-5 w-5 text-purple-glow/60" />
              <p className="text-sm leading-relaxed text-muted">{t.quote}</p>
              <p className="mt-5 font-display text-sm font-medium text-ink">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
