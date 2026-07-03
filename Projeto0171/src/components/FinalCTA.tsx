import { motion } from 'framer-motion'
import { CtaButton } from './ui/CtaButton'

export function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden px-6 py-32 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 m-auto h-[600px] w-[600px] animate-spin-slow rounded-full opacity-70 blur-[80px]"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0%, #A855F7 18%, transparent 38%, transparent 60%, #8B5CF6 78%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, #05030B 72%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="mx-auto max-w-xl font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          Sua próxima prova já tem um jeito diferente de ser estudada
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base text-muted sm:text-lg">
          Comece hoje e deixe a IA te mostrar exatamente por onde estudar.
        </p>
        <div className="mt-10 flex justify-center">
          <CtaButton size="lg">Começar agora</CtaButton>
        </div>
      </motion.div>
    </section>
  )
}
