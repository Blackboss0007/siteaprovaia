export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-purple-glow to-purple">
            <span className="font-display text-xs font-bold text-white">A</span>
          </span>
          <span className="font-display text-sm font-semibold text-ink">AprovaIA</span>
        </div>
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} AprovaIA. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
