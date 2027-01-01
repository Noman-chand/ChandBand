import Avatar from '@mui/material/Avatar'
import Container from '@mui/material/Container'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import { useState } from 'react'
import { instrumentsIntro } from '../../content/home.js'
import { instruments } from '../../content/instruments.js'
import SectionHeading from '../common/SectionHeading.jsx'
import HomeInstrumentPanel from './HomeInstrumentPanel.jsx'

/** A small, tabbed lesson on the instruments of a live desi band. */
export default function HomeInstruments() {
  const [active, setActive] = useState(0)
  const current = instruments[active]

  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink py-section text-white">
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,rgba(216,30,106,0.35),transparent_45%),radial-gradient(circle_at_10%_100%,rgba(35,54,160,0.9),transparent_55%)]"
      />
      <Container>
        <SectionHeading {...instrumentsIntro} kickerClassName="text-marigold" />

        <Tabs
          value={active}
          onChange={(_, index) => setActive(index)}
          variant="scrollable"
          allowScrollButtonsMobile
          textColor="inherit"
          aria-label="Instruments"
          className="mt-10 mb-12 border-b border-white/15 [&_.MuiTabs-indicator]:h-1 [&_.MuiTabs-indicator]:rounded-full [&_.MuiTabs-indicator]:bg-moon"
        >
          {instruments.map(({ id, name, image }) => (
            <Tab
              key={id}
              id={`instrument-tab-${id}`}
              aria-controls="instrument-panel"
              label={name}
              icon={<Avatar src={image} alt="" className="size-9 border-2 border-current" />}
              iconPosition="start"
              className="min-h-16 gap-1 text-lg font-semibold opacity-70 aria-selected:text-moon aria-selected:opacity-100"
            />
          ))}
        </Tabs>

        <div id="instrument-panel" role="tabpanel" aria-labelledby={`instrument-tab-${current.id}`}>
          <HomeInstrumentPanel key={current.id} instrument={current} />
        </div>
      </Container>
    </section>
  )
}
