import { useEffect, useState } from 'react'
import Mandala from './Mandala'

// Full-screen temple-door opening. Calls onOpen as the doors begin to part.
export default function Intro({ d, onOpen }) {
  const [phase, setPhase] = useState('closed') // closed -> opening -> gone
  useEffect(() => {
    document.body.style.overflow = phase === 'gone' ? '' : 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [phase])
  if (phase === 'gone') return null

  const open = () => {
    setPhase('opening'); onOpen()
    setTimeout(() => setPhase('gone'), 2100)
  }
  const opening = phase === 'opening'
  const door = 'absolute top-0 h-full w-1/2 overflow-hidden bg-gradient-to-b from-[#5E1424] to-[#38091A] transition-transform duration-[1800ms] ease-[cubic-bezier(.7,0,.2,1)]'
  return (
    <div className="fixed inset-0 z-[80]" aria-hidden={opening}>
      <div className={`${door} left-0 border-r border-gold-soft/40 ${opening ? '-translate-x-full' : ''}`}>
        <Mandala className="absolute right-0 top-1/2 h-[120vmax] w-[120vmax] max-w-none translate-x-1/2 -translate-y-1/2 text-gold/30 spin-slow" />
      </div>
      <div className={`${door} right-0 border-l border-gold-soft/40 ${opening ? 'translate-x-full' : ''}`}>
        <Mandala className="absolute left-0 top-1/2 h-[120vmax] w-[120vmax] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold/30 spin-slow" />
      </div>
      <div className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-all duration-700 ${opening ? 'scale-110 opacity-0' : ''}`}>
        <p className="fade-up font-display text-xl text-gold-light" style={{ '--d': '.2s' }}>{d.blessing}</p>
        <p className="fade-up mt-4 font-display text-lg italic text-cream/70" style={{ '--d': '.5s' }}>You are cordially invited</p>
        <h1 className="gold-text fade-up my-4 font-display text-5xl font-bold sm:text-7xl" style={{ '--d': '.8s' }}>{d.groom.first} &amp; {d.bride.first}</h1>
        <button onClick={open} aria-label="Open invitation"
          className="fade-up group relative mt-8 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#d0384f] to-[#7A1E2E] font-display text-3xl font-bold text-gold-light shadow-lift ring-4 ring-gold-soft/40 transition-transform hover:scale-105" style={{ '--d': '1.2s' }}>
          <span className="absolute inset-2 rounded-full border border-gold-soft/60" />
          {d.groom.first[0]}<span className="mx-0.5 text-xl">♥</span>{d.bride.first[0]}
          <span className="absolute -inset-3 animate-ping rounded-full border border-gold-soft/40" />
        </button>
        <p className="fade-up mt-6 text-sm tracking-wide text-cream/70" style={{ '--d': '1.5s' }}>Tap the seal to open</p>
      </div>
    </div>
  )
}
