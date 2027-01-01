import HomeBooking from '../components/home/HomeBooking.jsx'
import HomeEvents from '../components/home/HomeEvents.jsx'
import HomeFaq from '../components/home/HomeFaq.jsx'
import HomeGallery from '../components/home/HomeGallery.jsx'
import HomeHero from '../components/home/HomeHero.jsx'
import HomeInstruments from '../components/home/HomeInstruments.jsx'
import HomeLegacy from '../components/home/HomeLegacy.jsx'
import HomeReviews from '../components/home/HomeReviews.jsx'
import HomeVideos from '../components/home/HomeVideos.jsx'

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeEvents />
      <HomeGallery />
      <HomeLegacy />
      <HomeInstruments />
      <HomeReviews />
      <HomeVideos />
      <HomeFaq />
      <HomeBooking />
    </>
  )
}
