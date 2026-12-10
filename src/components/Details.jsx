import { CalendarHeart, Clock, MapPin, Navigation } from 'lucide-react'
import { Section, Reveal, InfoCard, Grid } from './ui'

// Only renders when wedding date / venue / events are filled in invitation.js
export default function Details({ d }) {
  const w = d.wedding
  const fmt = (x) => new Date(x).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const time = w.date && w.date.includes('T') && new Date(w.date).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })
  return (
    <Section id="details" title="Wedding Details" sub="शुभ विवाह">
      <Grid>
        <InfoCard icon={CalendarHeart} label="Date" value={w.date && fmt(w.date)} />
        <InfoCard icon={Clock} label="Time" value={time} />
        <InfoCard icon={MapPin} label="Venue" value={[w.venue, w.address].filter(Boolean).join(', ')} />
      </Grid>
      {w.mapLink && <Reveal className="mt-8 text-center"><a href={w.mapLink} target="_blank" rel="noreferrer" className="btn btn-gold"><Navigation size={16} />Get directions</a></Reveal>}
      {w.events.length > 0 && (
        <div className="relative mx-auto mt-14 max-w-2xl border-l border-gold-soft pl-8">
          {w.events.map((e, i) => (
            <Reveal key={i} delay={i * 100} className="relative mb-8 last:mb-0">
              <span className="absolute -left-[2.55rem] top-1.5 h-4 w-4 rounded-full border-2 border-gold bg-cream" />
              <p className="font-display text-2xl font-semibold text-maroon">{e.name}</p>
              <p className="text-ink/70">{[e.date && fmt(e.date), e.time, e.place].filter(Boolean).join(' · ')}</p>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}
