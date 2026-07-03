import { motion } from 'framer-motion'
import { Brain, Database, Target, TrendingUp, Clock, ShieldCheck } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'

const benefits = [
  { icon: Brain, title: 'IA Preditiva', desc: 'Athena cruza o histórico da sua banca e prevê os temas com maior chance de cair na prova.' },
  { icon: Database, title: 'Base de Dados', desc: 'Mais de 100 mil questões de concursos, ENEM e OAB mapeadas e organizadas por matéria.' },
  { icon: Target, title: 'Foco Inteligente', desc: 'Seu plano de estudos se ajusta todo dia com base no que você já domina e no que falta.' },
  { icon: TrendingUp, title: 'Alta Precisão', desc: '92% de assertividade nas previsões, validada em provas reais de concursos anteriores.' },
  { icon: Clock, title: 'Economize Tempo', desc: 'Pare de estudar tudo. Estude só o que realmente tem chance real de cair.' },
  { icon: ShieldCheck, title: 'Acompanhamento Real', desc: 'Relatórios de evolução para você e, se for professor, para acompanhar seus alunos.' },
]

export function Benefits() {
  return (
    <section id="beneficios" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Benefícios"
        title="Tudo que você precisa pra parar de estudar no escuro"
        description="Estudantes, professores e quem se prepara pra concurso, ENEM ou OAB — a AprovaIA organiza o caos do edital em um plano claro."
      />

      <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map(({ icon: Icon, title, desc }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group rounded-2xl border border-white/8 bg-card p-7 transition-colors hover:border-purple-glow/40"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-purple-glow/20 bg-purple/10 transition-transform group-hover:scale-110">
              <Icon className="h-5 w-5 text-purple-glow" />
            </div>
            <h3 className="mb-2 font-display text-lg font-semibold text-ink">{title}</h3>
            <p className="text-sm leading-relaxed text-muted">{desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
