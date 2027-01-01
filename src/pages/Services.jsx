import PageHeader from '../components/common/PageHeader.jsx'
import ServicesOtherEvents from '../components/services/ServicesOtherEvents.jsx'
import ServicesWeddingNights from '../components/services/ServicesWeddingNights.jsx'
import { servicesPage } from '../content/services.js'

export default function Services() {
  return (
    <>
      <PageHeader title={servicesPage.title} text={servicesPage.text} />
      <ServicesWeddingNights />
      <ServicesOtherEvents />
    </>
  )
}
