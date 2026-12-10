import { CalendarDays, MapPin, Ruler, Users, GraduationCap, Briefcase, Wallet, Weight, Sparkles, Download, Heart, Home } from 'lucide-react'
import { Section, Reveal, calcAge } from './ui'

const fmt = (x) => new Date(x).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

function Row({ icon: Icon, label, value }) {
  if (!value) return null
  return (
    <li className="flex gap-3 border-b border-gold-soft/40 py-2.5 last:border-0">
      <Icon size={18} className="mt-1 shrink-0 text-gold" />
      <div><p className="text-xs text-ink/50">{label}</p><p className="font-medium leading-snug">{value}</p></div>
    </li>
  )
}

function Profile({ p, side }) {
  const age = calcAge(p.dob)
  return (
    <Reveal dir={side} className="h-full">
      <article className="card-premium h-full overflow-hidden p-0">
        <div className="relative h-80 overflow-hidden">
          <img src={p.photos[0]} alt={p.name} className="h-full w-full object-cover object-top transition duration-[1500ms] hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-wine/85 via-wine/10 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6 text-cream">
            <p className="font-display text-lg italic text-gold-light">{p.role}</p>
            <h3 className="font-display text-3xl font-semibold">{p.fullName || p.name}</h3>
            {p.nameLocal && <p className="font-display text-xl text-cream/80">{p.nameLocal}</p>}
          </div>
        </div>
        <ul className="px-7 py-4">
          <Row icon={CalendarDays} label="Date of birth" value={p.dob && `${fmt(p.dob)} (${age} years)`} />
          <Row icon={MapPin} label="Birth place" value={p.birthPlace} />
          <Row icon={Users} label="Religion / Community" value={[p.religion, p.community].filter(Boolean).join(', ')} />
          <Row icon={Ruler} label="Height" value={p.height} />
          <Row icon={Weight} label="Weight" value={p.weight} />
          <Row icon={Sparkles} label="Complexion" value={p.complexion} />
          <Row icon={GraduationCap} label="Education" value={p.education} />
          <Row icon={Briefcase} label="Occupation" value={p.occupation} />
          <Row icon={Wallet} label="Annual income" value={p.income} />
          <Row icon={Home} label="Address" value={p.address} />
        </ul>
        {p.pdf && <div className="px-7 pb-7"><a href={p.pdf} download className="btn btn-gold w-full"><Download size={16} />Download biodata</a></div>}
      </article>
    </Reveal>
  )
}

export default function Couple({ d }) {
  return (
    <Section id="couple" title="The Couple" sub="वर - वधू">
      <div className="relative grid gap-8 md:grid-cols-2">
        <Profile p={d.groom} side="left" />
        <Profile p={d.bride} side="right" />
        <div className="pointer-events-none absolute left-1/2 top-40 z-10 hidden h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold text-wine shadow-lift md:flex">
          <Heart size={24} fill="currentColor" className="animate-pulse" />
        </div>
      </div>
    </Section>
  )
}
