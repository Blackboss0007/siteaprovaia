import { useRef, useState, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { CHECKOUT_URL } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface CtaButtonProps {
  children: React.ReactNode
  size?: 'md' | 'lg'
  className?: string
}

/**
 * Único componente de CTA do site inteiro.
 * Todos os botões da landing page renderizam este componente,
 * garantindo que exista apenas um destino de link em todo o projeto.
 */
export function CtaButton({ children, size = 'md', className }: CtaButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  function handleMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25
    setOffset({ x, y })
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <motion.a
      ref={ref}
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 12, mass: 0.5 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold text-bg',
        'bg-gradient-to-r from-white to-purple-100',
        'shadow-glow-sm transition-shadow hover:shadow-glow',
        size === 'lg' ? 'px-9 py-4 text-base' : 'px-6 py-3 text-sm',
        className,
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </motion.a>
  )
}
