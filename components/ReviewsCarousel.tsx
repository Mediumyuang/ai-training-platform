'use client'

import { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectCoverflow } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'

import 'swiper/css'
import 'swiper/css/effect-coverflow'
import './ReviewsCarousel.css'

type Review = {
  name: string
  role?: string
  text: string
}

const reviews: Review[] = [
  {
    name: 'Alex',
    role: 'Runner',
    text: 'Great platform — my endurance improved in just a few weeks.',
  },
  {
    name: 'Mila',
    role: 'Strength',
    text: 'Workouts are structured and easy to follow even on busy days.',
  },
  {
    name: 'Tom',
    role: 'Crossfit',
    text: 'Progression system keeps me motivated without overtraining.',
  },
  {
    name: 'Sara',
    role: 'Yoga',
    text: 'Finally a plan that balances strength, mobility, and recovery.',
  },
  {
    name: 'Leo',
    role: 'Beginner',
    text: 'First time I have stayed consistent for more than a month.',
  },
]

export function ReviewsCarousel() {
  const swiperRef = useRef<SwiperType | null>(null)
  const [isVisible, setIsVisible] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  // Pause autoplay when not visible (saves CPU)
  useEffect(() => {
    if (!containerRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
        if (swiperRef.current?.autoplay) {
          if (entry.isIntersecting) {
            swiperRef.current.autoplay.start()
          } else {
            swiperRef.current.autoplay.stop()
          }
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  // Pause when tab is hidden
  useEffect(() => {
    const handleVisibility = () => {
      if (swiperRef.current?.autoplay) {
        if (document.hidden) {
          swiperRef.current.autoplay.stop()
        } else if (isVisible) {
          swiperRef.current.autoplay.start()
        }
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [isVisible])

  return (
    <div className="reviews-shell" ref={containerRef}>
      <div className="reviews-viewport">
        <Swiper
          modules={[EffectCoverflow, Autoplay]}
          effect="coverflow"
          centeredSlides
          slidesPerView="auto"
          loop
          spaceBetween={28}
          onSwiper={(swiper) => {
            swiperRef.current = swiper
          }}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true, // Better UX
          }}
          speed={8500}
          allowTouchMove={false}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 180,
            modifier: 1.5,
            slideShadows: false,
          }}
          style={{ padding: '26px 0 70px' }}
        >
          {reviews.concat(reviews).map((review, idx) => (
            <SwiperSlide key={`${review.name}-${idx}`} className="review-slide">
              <div className="review-card">
                <div className="review-meta">
                  <div className="avatar-halo" aria-hidden />
                  <div>
                    <div className="review-name">{review.name}</div>
                    {review.role && <div className="review-role">{review.role}</div>}
                    <div className="review-stars" aria-label="5 star rating">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} aria-hidden className="star">
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="review-text">“{review.text}”</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

