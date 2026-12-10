import { Phone, MessageCircle, MapPin } from 'lucide-react'
import { Section, Reveal } from './ui'

const valid = (n) => /^[6-9]\d{9}$/.test(n)

function Card({ p, d }) {
  const msg = encodeURIComponent(`Hello, I received the wedding invitation of ${d.groom.first} & ${d.bride.first}.`)
  return (
    <div className="card-premium h-full p-8 text-center">
      <h3 className="font-display text-3xl font-semibold text-maroon">{p.first}'s family</h3>
      {p.address && <p className="mx-auto mt-3 flex max-w-xs items-start justify-center gap-2 text-sm text-ink/70"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" />{p.address}</p>}
      <div className="mt-6 grid gap-5">
        {p.phones.filter(valid).map((n) => (
          <div key={n} className="grid gap-2">
            <p className="font-display text-2xl">{n}</p>
            <div className="grid grid-cols-2 gap-2">
              <a href={`tel:+${d.countryCode}${n}`} className="btn bg-maroon text-cream"><Phone size={15} />Call</a>
              <a href={`https://wa.me/${d.countryCode}${n}?text=${msg}`} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-white"><MessageCircle size={15} />WhatsApp</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Contact({ d }) {
  return (
    <Section id="contact" title="Contact" sub="संपर्क" tint>
      <div className="mx-auto grid max-w-3xl gap-8 md:grid-cols-2">
        <Reveal dir="left" className="h-full"><Card p={d.groom} d={d} /></Reveal>
        <Reveal dir="right" className="h-full"><Card p={d.bride} d={d} /></Reveal>
      </div>
    </Section>
  )
}
