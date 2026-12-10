import { User, Briefcase, Users, Heart } from 'lucide-react'
import { Section, Reveal } from './ui'

function Item({ icon: Icon, label, value }) {
  if (!value) return null
  return (
    <li className="flex gap-4">
      <span className="ic flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-soft bg-sand text-gold"><Icon size={18} /></span>
      <div><p className="text-xs text-ink/50">{label}</p><p className="font-medium leading-snug">{value}</p></div>
    </li>
  )
}

function Family({ p, side }) {
  const f = p.family
  return (
    <Reveal dir={side} className="h-full">
      <div className="card-premium h-full p-8">
        <h3 className="mb-6 text-center font-display text-3xl font-semibold text-maroon">Family of {p.first}</h3>
        <ul className="grid gap-5">
          <Item icon={User} label="Father" value={f.father} />
          <Item icon={Briefcase} label="Father's occupation / business" value={f.fatherWork} />
          <Item icon={User} label="Mother" value={f.mother} />
          <Item icon={Users} label="Brother" value={f.brother} />
          <Item icon={Users} label="Sister" value={f.sister} />
          <Item icon={Heart} label="Maternal side (Mamekul)" value={f.maternal} />
        </ul>
      </div>
    </Reveal>
  )
}

export default function Families({ d }) {
  return (
    <Section id="families" title="Our Families" sub="कुटुंब" tint>
      <div className="grid gap-8 md:grid-cols-2">
        <Family p={d.groom} side="left" />
        <Family p={d.bride} side="right" />
      </div>
    </Section>
  )
}
