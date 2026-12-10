import { useEffect, useState } from 'react'

export default function Countdown({ date }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const diff = Math.max(new Date(date) - now, 0)
  const parts = [['Days', Math.floor(diff / 864e5)], ['Hours', Math.floor(diff / 36e5) % 24], ['Minutes', Math.floor(diff / 6e4) % 60], ['Seconds', Math.floor(diff / 1e3) % 60]]
  return (
    <div className="flex justify-center gap-3 sm:gap-5">
      {parts.map(([l, v]) => (
        <div key={l} className="w-[4.5rem] rounded-xl border border-gold-soft/50 bg-white/5 py-3 backdrop-blur sm:w-24">
          <p className="font-display text-3xl font-semibold text-gold-light sm:text-4xl">{String(v).padStart(2, '0')}</p>
          <p className="text-xs text-cream/60">{l}</p>
        </div>
      ))}
    </div>
  )
}
