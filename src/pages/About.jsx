import AboutFounder from '../components/about/AboutFounder.jsx'
import AboutIntro from '../components/about/AboutIntro.jsx'
import AboutPhotoStrip from '../components/about/AboutPhotoStrip.jsx'
import AboutSteps from '../components/about/AboutSteps.jsx'
import AboutTeam from '../components/about/AboutTeam.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import { about } from '../content/about.js'

export default function About() {
  return (
    <>
      <PageHeader title={about.title} />
      <AboutIntro />
      <AboutFounder />
      <AboutPhotoStrip />
      <AboutTeam />
      <AboutSteps />
    </>
  )
}
