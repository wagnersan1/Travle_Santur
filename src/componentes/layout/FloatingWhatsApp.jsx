import { MessageCircle } from 'lucide-react'
import { waLink } from '../../js/site'

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink('Olá! Vim pelo site e gostaria de solicitar um orçamento.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] py-3.5 pl-3.5 pr-3.5 text-white shadow-xl shadow-black/20 transition-all duration-300 hover:pr-5 sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-7 w-7 shrink-0" strokeWidth={2} fill="white" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-[10rem]">
        Fale conosco
      </span>
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-40" />
    </a>
  )
}
