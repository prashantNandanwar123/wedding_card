import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'

export default function FloatingActions({ d }) {
  const [show, setShow] = useState(false)
  useEffect(() => { const f = () => setShow(scrollY > 500); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  const num = d.groom.phones.find((p) => /^[6-9]\d{9}$/.test(p))
  if (!num) return null
  const t = encodeURIComponent(`Hello, I received the wedding invitation of ${d.groom.first} & ${d.bride.first}.`)
  return (
    <a href={`https://wa.me/${d.countryCode}${num}?text=${t}`} target="_blank" rel="noreferrer" aria-label="Send wishes on WhatsApp"
      className={`pulse-ring fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-all duration-500 ${show ? 'opacity-100' : 'pointer-events-none translate-y-8 opacity-0'}`}>
      <MessageCircle size={26} />
    </a>
  )
}
