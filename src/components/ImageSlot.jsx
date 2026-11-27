import { useState } from 'react'
import { ImageIcon } from 'lucide-react'

/**
 * Image slot. Pass `src` to show a real photo (lazy-loaded, with a fade-in).
 * Without `src` it renders a labelled placeholder so the layout is complete
 * and the photo can be dropped in later.
 */
export default function ImageSlot({ src, label, alt, className = '', ratio = 'aspect-[4/3]', priority = false }) {
  const [loaded, setLoaded] = useState(false)
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-forest-100 ${ratio} ${className}`}>
        <img
          src={src}
          alt={alt || label || ''}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
    )
  }
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label || 'photo'}`}
      className={`slot-pattern relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-forest-100 to-forest-50 ${ratio} ${className}`}
    >
      <div className="flex flex-col items-center gap-2 px-4 text-center text-forest-600">
        <ImageIcon className="h-6 w-6" aria-hidden="true" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em]">Photo slot</span>
        {label && <span className="max-w-[16rem] text-xs text-forest-700/80">{label}</span>}
      </div>
    </div>
  )
}
