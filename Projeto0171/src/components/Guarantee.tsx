import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'

export function Guarantee() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center"
      >
        <ShieldCheck className="mb-4 h-9 w-9 text-purple-glow" />
        <h3 className="font-display text-xl font-semibold text-ink">Garantia de 7 dias</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          Se a AprovaIA não fizer sentido pra você nos primeiros 7 dias, devolvemos 100% do valor
          pago. Sem burocracia.
        </p>
      </motion.div>
    </section>
  )
}
