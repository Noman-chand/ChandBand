import { weddingNights } from '../../content/services.js'
import ServicesNightRow from './ServicesNightRow.jsx'

export default function ServicesWeddingNights() {
  return weddingNights.map((night) => <ServicesNightRow key={night.id} night={night} />)
}
