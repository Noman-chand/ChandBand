import ExpandMore from '@mui/icons-material/ExpandMore'
import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import Container from '@mui/material/Container'
import { faq } from '../../content/faq.js'
import { faqIntro } from '../../content/home.js'
import { questionLink } from '../../utils/whatsapp.js'
import SectionHeading from '../common/SectionHeading.jsx'
import WhatsAppButton from '../common/WhatsAppButton.jsx'

export default function HomeFaq() {
  return (
    <section className="py-section">
      <Container className="grid gap-gutter md:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHeading kicker={faqIntro.kicker} title={faqIntro.title} />
          <p className="mt-4">Still have a question? Ask us directly.</p>
          <WhatsAppButton href={questionLink()} variant="outlined" color="ink" className="mt-5">
            Ask on WhatsApp
          </WhatsAppButton>
        </div>

        <div className="grid content-start gap-3">
          {faq.map(({ question, answer }) => (
            <Accordion
              key={question}
              disableGutters
              elevation={0}
              className="rounded-2xl bg-white shadow-sm before:hidden"
            >
              <AccordionSummary expandIcon={<ExpandMore className="text-rani" />} className="px-6 py-2">
                <span className="text-lg font-semibold">{question}</span>
              </AccordionSummary>
              <AccordionDetails className="px-6 pt-0 pb-6">
                <p>{answer}</p>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </Container>
    </section>
  )
}
