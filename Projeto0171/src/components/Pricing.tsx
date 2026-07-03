import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { CtaButton } from './ui/CtaButton'
import { PRICE_FROM, PRICE_NOW, PRICE_CENTS } from '@/lib/constants'

const included = [
  'Acesso completo à Athena, sua mentora de IA',
  'Base de +100 mil questões comentadas',
  'Mapa Inteligente com seu progresso por matéria',
  'Plano de estudos que se atualiza automaticamente',
  'Simulados ilimitados',
]

export function Pricing() {
  return (
    <section id="preco" className="mx-auto max-w-2xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-purple-glow/20 bg-card p-8 shadow-glow sm:p-12"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-glow">
          Oferta de lançamento
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
          Acesso completo à AprovaIA
        </h2>

        <div className="mt-6 flex items-baseline gap-2">
          <span className="text-sm text-muted line-through">{PRICE_FROM}</span>
          <span className="font-mono text-4xl font-semibold text-ink sm:text-5xl">
            R$ {PRICE_NOW}
          </span>
          <span className="font-mono text-lg text-muted">,{PRICE_CENTS}</span>
        </div>
        <p className="mt-1 text-xs text-muted">pagamento único · acesso liberado na hora</p>

        <ul className="mt-8 space-y-3">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-muted sm:text-base">
              <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-purple-glow" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <CtaButton size="lg" className="w-full">
            Quero começar agora
          </CtaButton>
        </div>
      </motion.div>
    </section>
  )
}
