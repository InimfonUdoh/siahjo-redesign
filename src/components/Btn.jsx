import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const variants = {
  primary:
    'bg-forest-700 text-white hover:bg-forest-800 shadow-soft hover:shadow-lift',
  outline:
    'border border-forest-300 text-forest-800 bg-white hover:border-forest-600 hover:bg-forest-50',
  light: 'bg-white text-forest-800 hover:bg-forest-100',
  ghostLight: 'border border-white/30 text-white hover:bg-white/10',
}

export default function Btn({
  to,
  href,
  onClick,
  variant = 'primary',
  arrow = true,
  children,
  className = '',
  type = 'button',
  disabled,
  external,
  ...rest
}) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`
  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {inner}
      </Link>
    )
  }
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {inner}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls} {...rest}>
      {inner}
    </button>
  )
}
