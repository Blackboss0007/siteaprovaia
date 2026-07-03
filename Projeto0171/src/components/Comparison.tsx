import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'

const rows = [
  { label: 'Sabe o que realmente cai na prova', old: false, aprova: true },
  { label: 'Plano de estudos que se ajusta sozinho', old: false, aprova: true },
  { label: 'Base de questões comentadas', old: true, aprova: true },
  { label: 'Mentoria disponível a qualquer hora', old: false, aprova: true },
  { label: 'Custo mensal alto e recorrente', old: true, aprova: false },
]

export function Comparison() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-28">
      <SectionHeading eyebrow="Comparativo" title="Método tradicional vs. AprovaIA" />

      <div className="mt-14 overflow-hidden rounded-2xl border border-white/8 bg-card">
        <div className="grid grid-cols-3 border-b border-white/8 px-6 py-4 text-xs uppercase tracking-wider text-muted sm:text-sm">
          <span></span>
          <span className="text-center">Método tradicional</span>
          <span className="text-center text-purple-glow">AprovaIA</span>
        </div>
        {rows.map((row, i) => (
          <motion.div
            key={row.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="grid grid-cols-3 items-center border-b border-white/5 px-6 py-4 text-sm last:border-b-0 sm:text-base"
          >
            <span className="pr-2 text-ink">{row.label}</span>
            <span className="flex justify-center">
              {row.old ? <Check className="h-4 w-4 text-muted" /> : <X className="h-4 w-4 text-muted/40" />}
            </span>
            <span className="flex justify-center">
              {row.aprova ? <Check className="h-4 w-4 text-purple-glow" /> : <X className="h-4 w-4 text-muted/40" />}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
