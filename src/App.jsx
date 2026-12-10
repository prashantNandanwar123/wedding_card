import { useState } from 'react'
import inv from './data/invitation'
import { hasAny } from './components/ui'
import Intro from './components/Intro'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Couple from './components/Couple'
import Families from './components/Families'
import Details from './components/Details'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

export default function App() {
  const [opened, setOpened] = useState(false)
  const hasDetails = hasAny({ ...inv.wedding, events: inv.wedding.events })
  const links = [['couple', 'Couple'], ['families', 'Families'], hasDetails && ['details', 'Details'], ['gallery', 'Gallery'], ['contact', 'Contact']].filter(Boolean)
  return (
    <>
      <Intro d={inv} onOpen={() => setOpened(true)} />
      <ScrollProgress />
      <Navbar links={links} title={`${inv.groom.first} & ${inv.bride.first}`} />
      <main>
        {opened ? <Hero d={inv} /> : <section id="top" className="hero-bg min-h-screen" />}
        <Couple d={inv} />
        <Families d={inv} />
        {hasDetails && <Details d={inv} />}
        <Gallery d={inv} />
        <Contact d={inv} />
      </main>
      <Footer d={inv} />
      <FloatingActions d={inv} />
    </>
  )
}
