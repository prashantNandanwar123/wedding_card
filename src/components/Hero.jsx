import { useEffect, useRef } from 'react'
import { CalendarHeart, MapPin, Heart } from 'lucide-react'
import Mandala from './Mandala'
import Petals from './Petals'
import Countdown from './Countdown'
import { Ornament } from './ui'

const Letters = ({ text, offset = 0 }) =>
  text.split('').map((c, i) => <span key={i} className="ch" style={{ '--i': i + offset }}>{c}</span>)

const Arch = ({ src, alt, className = '', delay }) => (
  <div className={`relative ${className}`}>
    <div className="absolute -inset-3 rounded-t-full rounded-b-[1.6rem] border border-gold-soft/60" />
    <div className="arch-in relative overflow-hidden rounded-t-full rounded-b-2xl border-[5px] border-gold-light/80 bg-sand shadow-lift" style={{ animationDelay: delay }}>
      <img src={src} alt={alt} className="aspect-[3/4.3] w-full object-cover object-top" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine/30 via-transparent to-transparent" />
    </div>
  </div>
)

export default function Hero({ d }) {
  const sec = useRef(null), box = useRef(null)
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return
    const mv = (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5
      box.current.style.transform = `translate(${x * -16}px, ${y * -10}px)`
    }
    const s = sec.current; s.addEventListener('mousemove', mv)
    return () => s.removeEventListener('mousemove', mv)
  }, [])
  const w = d.wedding
  const date = w.date && new Date(w.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <section id="top" ref={sec} className="hero-bg relative flex min-h-screen items-center overflow-hidden px-5 py-28">
      <Mandala className="pointer-events-none absolute left-1/2 top-1/2 h-[80rem] w-[80rem] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold/20 spin-slow" />
      <Petals count={34} />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <div className="order-2 text-center lg:order-1">
          <p className="fade-up font-display text-2xl text-gold-light" style={{ '--d': '.1s' }}>{d.blessing}</p>
          <p className="fade-up mt-3 font-display text-xl italic text-cream/75" style={{ '--d': '.3s' }}>Together with their families, invite you to the wedding of</p>
          <h1 className="mt-5 font-display font-bold leading-[1.02] text-cream drop-shadow-[0_4px_20px_rgba(0,0,0,.35)]" aria-label={`${d.groom.first} and ${d.bride.first}`}>
            <span className="block text-6xl sm:text-8xl" aria-hidden="true"><Letters text={d.groom.first} /></span>
            <span className="gold-text fade-up my-1 block text-5xl italic sm:text-6xl" style={{ '--d': '1.1s' }} aria-hidden="true">&amp;</span>
            <span className="block text-6xl sm:text-8xl" aria-hidden="true"><Letters text={d.bride.first} offset={9} /></span>
          </h1>
          <div className="fade-up my-7" style={{ '--d': '1.6s' }}><Ornament light /></div>
          <div className="fade-up" style={{ '--d': '1.8s' }}>
            {w.date ? (
              <>
                <p className="flex items-center justify-center gap-2 text-lg text-cream"><CalendarHeart size={18} className="text-gold-light" />{date}</p>
                {w.venue && <p className="mt-1 flex items-center justify-center gap-2 text-cream/80"><MapPin size={16} className="text-gold-light" />{w.venue}</p>}
                <div className="mt-7"><Countdown date={w.date} /></div>
              </>
            ) : (
              <p className="mx-auto max-w-sm rounded-full border border-gold-soft/40 bg-white/5 px-6 py-2 text-cream/85 backdrop-blur">Date and venue will be shared soon</p>
            )}
          </div>
          <div className="fade-up mt-9 flex flex-wrap justify-center gap-3" style={{ '--d': '2.1s' }}>
            <a href="#couple" className="btn btn-gold"><Heart size={17} />Meet the couple</a>
            <a href="#gallery" className="btn btn-ghost">View gallery</a>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-md lg:order-2">
          <div className="float"><div ref={box} className="grid grid-cols-2 gap-6 transition-transform duration-300 ease-out">
            <Arch src={d.groom.photos[0]} alt={d.groom.name} delay=".3s" />
            <Arch src={d.bride.photos[0]} alt={d.bride.name} className="mt-12" delay=".6s" />
          </div></div>
        </div>
      </div>
    </section>
  )
}
