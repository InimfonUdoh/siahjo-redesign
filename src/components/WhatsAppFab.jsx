import { MessageCircle } from 'lucide-react'
import { waLink } from '../data/site'

export default function WhatsAppFab() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SIAHJO on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-forest-700 px-4 py-3 text-sm font-semibold text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-forest-800 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
