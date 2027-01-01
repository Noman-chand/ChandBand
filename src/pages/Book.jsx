import BookFormSection from '../components/book/BookFormSection.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import { booking } from '../content/home.js'

export default function Book() {
  return (
    <>
      <PageHeader title={booking.title} text={booking.text} />
      <BookFormSection />
    </>
  )
}
