import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { Section, Reveal } from './ui'

export default function Gallery({ d }) {
  const all = [...d.groom.photos.map((src) => ({ src, who: 'groom' })), ...d.bride.photos.map((src) => ({ src, who: 'bride' }))]
  const [tab, setTab] = useState('all')
  const imgs = tab === 'all' ? all : all.filter((x) => x.who === tab)
  const [i, setI] = useState(null)
  const touch = useRef(0)
  const step = useCallback((n) => setI((v) => (v + n + imgs.length) % imgs.length), [imgs.length])
  useEffect(() => {
    if (i === null) return
    const k = (e) => (e.key === 'Escape' ? setI(null) : e.key === 'ArrowRight' ? step(1) : e.key === 'ArrowLeft' && step(-1))
    addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [i, step])
  const tabs = [['all', 'Together'], ['groom', d.groom.first], ['bride', d.bride.first]]

  return (
    <Section id="gallery" title="Photo Gallery" sub="छायाचित्रे">
      <div className="mb-10 flex justify-center gap-2">
        {tabs.map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`rounded-full border px-5 py-2 text-sm transition ${tab === k ? 'border-gold bg-maroon text-cream shadow-soft' : 'border-gold-soft bg-white/60 text-ink hover:border-gold'}`}>{l}</button>
        ))}
      </div>
      <div key={tab} className="columns-2 gap-5 md:columns-3">
        {imgs.map((m, n) => (
          <Reveal key={m.src} delay={n * 90} className="mb-5 break-inside-avoid">
            <button onClick={() => setI(n)} aria-label={`Open photo ${n + 1}`} className="group relative block w-full overflow-hidden rounded-2xl border border-gold-soft bg-sand p-1.5 shadow-soft transition-shadow duration-500 hover:shadow-lift">
              <div className="relative overflow-hidden rounded-xl">
                <img src={m.src} alt="" loading="lazy" className="w-full transition duration-[1200ms] group-hover:scale-110" />
                <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-wine/70 via-transparent to-transparent pb-4 opacity-0 transition duration-500 group-hover:opacity-100">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-light text-wine"><ZoomIn size={18} /></span>
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
      {i !== null && (
        <div className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-wine/95 p-4 backdrop-blur-md" onClick={() => setI(null)} role="dialog" aria-modal="true"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1) }}>
          <button className="absolute right-5 top-5 rounded-full border border-gold-soft/40 p-2 text-cream hover:bg-white/10" onClick={() => setI(null)} aria-label="Close"><X size={26} /></button>
          <button className="absolute left-2 z-10 rounded-full border border-gold-soft/40 p-2 text-cream hover:bg-white/10 sm:left-8" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous"><ChevronLeft size={30} /></button>
          <img key={imgs[i].src} src={imgs[i].src} alt="" onClick={(e) => e.stopPropagation()} className="lb-img max-h-[76vh] max-w-[84vw] rounded-lg border-4 border-gold-light/70 object-contain shadow-lift" />
          <button className="absolute right-2 z-10 rounded-full border border-gold-soft/40 p-2 text-cream hover:bg-white/10 sm:right-8" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next"><ChevronRight size={30} /></button>
          <div className="mt-5 flex gap-2" onClick={(e) => e.stopPropagation()}>
            {imgs.map((m, n) => (
              <button key={m.src} onClick={() => setI(n)} aria-label={`Photo ${n + 1}`} className={`h-14 w-11 overflow-hidden rounded border-2 transition ${n === i ? 'border-gold-light' : 'border-transparent opacity-50 hover:opacity-90'}`}>
                <img src={m.src} alt="" className="h-full w-full object-cover object-top" />
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-cream/60">{i + 1} / {imgs.length}</p>
        </div>
      )}
    </Section>
  )
}
