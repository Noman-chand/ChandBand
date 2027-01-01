import Container from '@mui/material/Container'
import { team, teamIntro } from '../../content/team.js'
import CardCarousel from '../common/CardCarousel.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import AboutTeamCard from './AboutTeamCard.jsx'

export default function AboutTeam() {
  if (team.length === 0) return null

  return (
    <section className="py-section">
      <Container>
        <CardCarousel heading={<SectionHeading {...teamIntro} />} label={teamIntro.title} perView={4}>
          {team.map((member) => (
            <AboutTeamCard key={member.id} member={member} />
          ))}
        </CardCarousel>
      </Container>
    </section>
  )
}
