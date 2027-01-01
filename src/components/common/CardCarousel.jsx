import ArrowBack from '@mui/icons-material/ArrowBack'
import ArrowForward from '@mui/icons-material/ArrowForward'
import IconButton from '@mui/material/IconButton'
import { Children, useState } from 'react'
import { A11y, Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const arrowClass = 'border-2 border-current text-ink hover:bg-ink hover:text-white'

/**
 * A row of cards that slides by itself, with arrows, dots and swipe.
 * `heading` sits on the left of the arrows. `perView` is how many cards show on wide screens.
 */
export default function CardCarousel({ heading, label, perView = 3, children }) {
  const [swiper, setSwiper] = useState(null)
  const slides = Children.toArray(children)
  const canLoop = slides.length >= perView * 2

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>{heading}</div>
        <div className="flex gap-3">
          <IconButton aria-label="Previous" className={arrowClass} onClick={() => swiper?.slidePrev()}>
            <ArrowBack />
          </IconButton>
          <IconButton aria-label="Next" className={arrowClass} onClick={() => swiper?.slideNext()}>
            <ArrowForward />
          </IconButton>
        </div>
      </div>

      <Swiper
        modules={[A11y, Autoplay, Pagination]}
        onSwiper={setSwiper}
        aria-label={label}
        spaceBetween={20}
        slidesPerView={1.1}
        breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: perView } }}
        loop={canLoop}
        rewind={!canLoop}
        speed={700}
        grabCursor
        autoplay={reduceMotion ? false : { delay: 3500, pauseOnMouseEnter: true, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="pb-14 [--swiper-pagination-bullet-inactive-color:var(--color-ink)] [--swiper-pagination-color:var(--color-rani)]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.key} className="h-auto pb-2">
            {slide}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
