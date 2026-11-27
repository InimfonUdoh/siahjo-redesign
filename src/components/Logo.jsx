export function LogoMark({ className = 'h-10 w-10', tone = 'dark' }) {
  const bg = tone === 'dark' ? '#1E5139' : '#E3EEE8'
  const fg = tone === 'dark' ? '#E3EEE8' : '#1E5139'
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill={bg} />
      {/* I-beam, a nod to structural steel */}
      <path d="M11 11h18v4H22v10h7v4H11v-4h7V15h-7z" fill={fg} />
    </svg>
  )
}

export default function Logo({ tone = 'dark' }) {
  const text = tone === 'dark' ? 'text-forest-900' : 'text-white'
  const sub = tone === 'dark' ? 'text-forest-600' : 'text-forest-200'
  return (
    <span className="flex items-center gap-3">
      <LogoMark tone={tone} />
      <span className="leading-none">
        <span className={`block font-display text-xl font-semibold tracking-wide ${text}`}>SIAHJO</span>
        <span className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] ${sub}`}>
          Nigeria Limited
        </span>
      </span>
    </span>
  )
}
