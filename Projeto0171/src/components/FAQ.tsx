import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'

const faqs = [
  {
    q: 'A AprovaIA serve para qual tipo de prova?',
    a: 'Concursos públicos de qualquer banca, ENEM e exame da OAB. A IA se adapta ao edital ou formato que você escolher.',
  },
  {
    q: 'Preciso saber usar tecnologia pra usar a plataforma?',
    a: 'Não. A interface foi pensada pra ser simples — se você usa WhatsApp, consegue usar a AprovaIA sem dificuldade.',
  },
  {
    q: 'A Athena substitui um professor?',
    a: 'Ela complementa. A Athena tira dúvidas pontuais e organiza seu estudo, mas recomendamos aulas para temas mais complexos quando necessário.',
  },
  {
    q: 'Posso usar em qualquer dispositivo?',
    a: 'Sim. A AprovaIA funciona no navegador, tanto no computador quanto no celular, sem precisar instalar nada.',
  },
  {
    q: 'Como funciona o pagamento?',
    a: 'O pagamento é processado com segurança pela Cakto e o acesso é liberado automaticamente após a confirmação.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-28">
      <SectionHeading eyebrow="FAQ" title="Perguntas frequentes" />

      <div className="mt-14 space-y-3">
        {faqs.map((item, i) => {
          const isOpen = open === i
          return (
            <div key={item.q} className="overflow-hidden rounded-2xl border border-white/8 bg-card">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="font-display text-sm font-medium text-ink sm:text-base">{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 flex-shrink-0 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                  >
                    <p className="px-6 pb-5 text-sm leading-relaxed text-muted">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
