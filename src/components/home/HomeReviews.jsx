import Container from '@mui/material/Container'
import { reviewsIntro } from '../../content/home.js'
import { reviews } from '../../content/reviews.js'
import CardCarousel from '../common/CardCarousel.jsx'
import Urdu from '../common/Urdu.jsx'
import HomeReviewCard from './HomeReviewCard.jsx'

export default function HomeReviews() {
  if (reviews.length === 0) return null

  const heading = (
    <>
      <h2>{reviewsIntro.title}</h2>
      <Urdu as="p" className="text-[clamp(1.3rem,2.4vw,1.8rem)] text-rani">
        {reviewsIntro.urduTitle}
      </Urdu>
    </>
  )

  return (
    <section className="bg-linear-to-b from-paper to-moon/40 py-section">
      <Container>
        <CardCarousel heading={heading} label={reviewsIntro.title}>
          {reviews.map((review) => (
            <HomeReviewCard key={review.id} review={review} />
          ))}
        </CardCarousel>
      </Container>
    </section>
  )
}
