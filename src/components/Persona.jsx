import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCards } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-cards'
import './Persona.css'

import drillerAvatar from '../assets/personas/driller-instructor.jpg'
import billBurrAvatar from '../assets/personas/bill-burr.jpg'
import catholicGuiltAvatar from '../assets/personas/catholic-guilt.jpg'
import motherInLawAvatar from '../assets/personas/mother-in-law.jpg'
import maxxAvatar from '../assets/personas/retardmaxx.jpg'

const SLIDES = [
  {
    id: 1,
    title: 'Driller Instructor',
    avatar: drillerAvatar,
    styleName: 'Brutal Honesty & Zero-tolerance',
    description:
      "This coach doesn't negotiate, doesn't ask how you're feeling, doesn't care about your context. He will challenge you to push beyond comfort zones to achieve your goals - whether you like it or not.",
  },
  {
    id: 2,
    title: 'Bill Burr',
    avatar: billBurrAvatar,
    styleName: 'Sarcastic Rants & Tough Love',
    description:
      "This coach will repeat your excuses back to you until you hear how ridiculous they sound. Expect exasperated rants, zero patience for self-pity, and the rare compliment buried under three layers of sarcasm.",
  },
  {
    id: 3,
    title: 'Catholic Guilt',
    avatar: catholicGuiltAvatar,
    styleName: 'Shame, Sighs & Redemption',
    description:
      "This coach never raises his voice - he doesn't have to. He simply reminds you of everyone you're letting down, mentions the sacrifices made on your behalf, and lets the guilt do the heavy lifting until you get back to work.",
  },
  {
    id: 4,
    title: 'Mother-in-law',
    avatar: motherInLawAvatar,
    styleName: 'Passive-aggression & Pointed Comparisons',
    description:
      "This coach wraps every criticism in a compliment and every compliment in a warning. You'll hear how well everyone else is doing and get gentle questions about your life choices - until you finish the workout just to prove her wrong.",
  },
  {
    id: 5,
    title: 'Retardmaxx',
    avatar: maxxAvatar,
    styleName: 'Unhinged Maximalism & Zero Nuance',
    description:
      "This coach has two settings: max and more. No pacing, no moderation, no thinking twice - every session is full-send chaos delivered with total confidence. Somehow you always end up doing more than you planned.",
  },
]

function SpeakerIcon() {
  return (
    <svg className="persona-voice-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 9v6h4l5 5V4L7 9H3z" />
      <path d="M16.5 12a4.5 4.5 0 0 0-2.5-4.03v8.06A4.5 4.5 0 0 0 16.5 12z" />
      <path d="M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
    </svg>
  )
}

function Persona() {
  const swiperRef = useRef(null)

  return (
    <section className="persona">
      <Swiper
        className="persona-deck"
        modules={[EffectCards]}
        effect="cards"
        cardsEffect={{
          perSlideRotate: 4,
          perSlideOffset: 9,
          slideShadows: false,
        }}
        grabCursor
        loop
        loopPreventsSliding={false}
        onSwiper={(swiper) => {
          swiperRef.current = swiper
          // Slides can finish mounting after Swiper's first paint, losing the
          // cards-effect transforms; repaint once React has committed
          requestAnimationFrame(() => swiper.update())
        }}
      >
        {/* Slides rendered twice: Swiper's loop mode needs more slides than
            the cards effect reserves for the loop buffer, or it misbehaves */}
        {[...SLIDES, ...SLIDES].map((slide, i) => (
          <SwiperSlide key={`${slide.id}-${i}`} className="persona-card">
            <article className="persona-card-body">
              <img className="persona-avatar" src={slide.avatar} alt="" draggable="false" />
              <h2 className="persona-title">{slide.title}</h2>
              <div className="persona-voice">
                <SpeakerIcon />
                <span>Listen to their voice sample</span>
              </div>
              <div className="persona-section">
                <h3>Communication Style</h3>
                <p className="persona-style-name">{slide.styleName}</p>
                <p className="persona-description">{slide.description}</p>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="persona-actions">
        <button
          type="button"
          className="persona-action persona-action-nope"
          aria-label="Previous card"
          onClick={() => swiperRef.current?.slidePrev()}
        >
          ✕
        </button>
        <button
          type="button"
          className="persona-action persona-action-like"
          aria-label="Next card"
          onClick={() => swiperRef.current?.slideNext()}
        >
          ♥
        </button>
      </div>
    </section>
  )
}

export default Persona
