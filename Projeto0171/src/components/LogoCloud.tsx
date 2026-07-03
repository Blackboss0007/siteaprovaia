const mentions = ['Instagram', 'TikTok', 'YouTube', 'Telegram', 'WhatsApp']

export function LogoCloud() {
  return (
    <section className="border-y border-white/5 py-10">
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-6 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted/70">
          Comunidade AprovaIA presente em
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {mentions.map((name) => (
            <span key={name} className="font-display text-sm font-medium text-muted/60 sm:text-base">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
