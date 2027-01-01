import PageHeader from '../components/common/PageHeader.jsx'
import ContactSection from '../components/contact/ContactSection.jsx'
import { contactPage } from '../content/contact.js'

export default function Contact() {
  return (
    <>
      <PageHeader title={contactPage.title} text={contactPage.text} />
      <ContactSection />
    </>
  )
}
