import Container from '@mui/material/Container'
import ContactMessage from './ContactMessage.jsx'
import ContactMethods from './ContactMethods.jsx'

export default function ContactSection() {
  return (
    <section className="py-section">
      <Container className="grid items-start gap-gutter lg:grid-cols-[1.1fr_1fr]">
        <ContactMethods />
        <ContactMessage />
      </Container>
    </section>
  )
}
