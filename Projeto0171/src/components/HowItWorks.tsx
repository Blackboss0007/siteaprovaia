import { motion } from 'framer-motion'
import { SectionHeading } from './ui/SectionHeading'

const steps = [
  { n: '01', title: 'Diga qual prova você quer passar', desc: 'ENEM, OAB ou o edital do concurso específico — a IA se adapta ao seu objetivo.' },
  { n: '02', title: 'A IA analisa o histórico da banca', desc: 'Milhares de provas anteriores são cruzadas pra identificar os padrões que mais se repetem.' },
  { n: '03', title: 'Você recebe seu plano de estudos', desc: 'Um cronograma vivo, que se ajusta conforme seu desempenho nos simulados.' },
  { n: '04', title: 'Estuda com a Athena ao seu lado', desc: 'Tire dúvidas, resolva questões comentadas e revise só o que ainda precisa fixar.' },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="mx-auto max-w-5xl px-6 py-28">
      <SectionHeading
        eyebrow="Como funciona"
        title="Da inscrição ao seu plano de estudos em minutos"
      />

      <div className="mt-16 space-y-4">
        {steps.map((step, i) => (
          <motion.div
            key={step.n}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col gap-4 rounded-2xl border border-white/8 bg-card p-7 sm:flex-row sm:items-center sm:gap-8"
          >
            <span className="font-mono text-3xl font-semibold text-purple-glow/50">{step.n}</span>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
