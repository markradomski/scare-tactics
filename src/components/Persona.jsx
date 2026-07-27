import { useId, useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCards } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-cards'
import './Persona.css'

function AvatarFrame({ children }) {
  const clipId = useId().replace(/:/g, '')
  return (
    <svg className="persona-avatar" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx="60" cy="60" r="57" />
        </clipPath>
      </defs>
      <circle cx="60" cy="60" r="57" fill="#f2f2f4" stroke="#c2c2c7" strokeWidth="2" />
      <g clipPath={`url(#${clipId})`}>{children}</g>
    </svg>
  )
}

function DrillerAvatar() {
  return (
    <AvatarFrame>
      <path d="M20 122 a40 34 0 0 1 80 0" fill="#556036" />
      <circle cx="60" cy="58" r="23" fill="#e6b287" />
      <path d="M44 41 c1 -14 7 -19 16 -19 c9 0 15 5 16 19 z" fill="#5a6338" />
      <ellipse cx="60" cy="41" rx="33" ry="6.5" fill="#4a5230" />
      <path
        d="M46 53 l11 4 M74 53 l-11 4"
        stroke="#3b2d21"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="51.5" cy="63" r="2.3" fill="#2e241c" />
      <circle cx="68.5" cy="63" r="2.3" fill="#2e241c" />
      <ellipse cx="60" cy="75" rx="8" ry="6" fill="#6e281e" />
      <rect x="54" y="70" width="12" height="3.5" rx="1.5" fill="#fff" />
    </AvatarFrame>
  )
}

function BillBurrAvatar() {
  return (
    <AvatarFrame>
      <path d="M20 122 a40 34 0 0 1 80 0" fill="#3e4a56" />
      <circle cx="60" cy="58" r="23" fill="#f2cba6" />
      <path d="M38 50 q-2 8 0 14 l5 0 q-2 -7 0 -12 z" fill="#c07347" />
      <path d="M82 50 q2 8 0 14 l-5 0 q2 -7 0 -12 z" fill="#c07347" />
      <path
        d="M46 52 l10 -1 M64 50 l10 3"
        stroke="#8a6248"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="51" cy="58" r="2.2" fill="#2e241c" />
      <circle cx="69" cy="58" r="2.2" fill="#2e241c" />
      <path
        d="M47 64 a13 15 0 0 0 26 0"
        stroke="#c07347"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M54 71 h12" stroke="#7a4a33" strokeWidth="2.5" strokeLinecap="round" />
    </AvatarFrame>
  )
}

function CatholicGuiltAvatar() {
  return (
    <AvatarFrame>
      <path d="M20 122 a40 34 0 0 1 80 0" fill="#26282e" />
      <rect x="51" y="93" width="18" height="9" rx="3" fill="#f7f7f4" />
      <path d="M60 105 v12 M54.5 110 h11" stroke="#cfa94e" strokeWidth="2.5" />
      <circle cx="60" cy="58" r="23" fill="#eec5a5" />
      <path d="M37 56 a23 23 0 0 1 46 0 h-6 a17 17 0 0 0 -34 0 z" fill="#9ba1ab" />
      <path
        d="M46 53 l11 -3 M74 53 l-11 -3"
        stroke="#4a4038"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="51" cy="60" r="2.2" fill="#2e241c" />
      <circle cx="69" cy="60" r="2.2" fill="#2e241c" />
      <path
        d="M53 76 q7 -6 14 0"
        stroke="#4a4038"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
    </AvatarFrame>
  )
}

function MotherInLawAvatar() {
  return (
    <AvatarFrame>
      <path d="M20 122 a40 34 0 0 1 80 0" fill="#7c4f74" />
      <g fill="#f2ecdc" stroke="#d8cfb6" strokeWidth="1">
        <circle cx="48" cy="94" r="2.4" />
        <circle cx="54" cy="97" r="2.4" />
        <circle cx="60" cy="98" r="2.4" />
        <circle cx="66" cy="97" r="2.4" />
        <circle cx="72" cy="94" r="2.4" />
      </g>
      <circle cx="60" cy="59" r="22" fill="#f0c8a8" />
      <circle cx="60" cy="31" r="9" fill="#c3c6cd" />
      <path d="M38 57 a22 22 0 0 1 44 0 h-6 a16 16 0 0 0 -32 0 z" fill="#c3c6cd" />
      <circle cx="39" cy="68" r="2" fill="#e5c86a" />
      <circle cx="81" cy="68" r="2" fill="#e5c86a" />
      <path
        d="M45.5 50 q5 -3 10 -1 M63.5 52 q5 -2 10 0"
        stroke="#8d8d95"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="51" cy="60.5" r="1.8" fill="#2e241c" />
      <circle cx="69" cy="60.5" r="1.8" fill="#2e241c" />
      <g fill="none" stroke="#6d5a66" strokeWidth="2">
        <circle cx="51" cy="60" r="6.5" />
        <circle cx="69" cy="60" r="6.5" />
        <path d="M57.5 60 h5" />
      </g>
      <path
        d="M55 76 q5 2 10 0"
        stroke="#8a5a50"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
    </AvatarFrame>
  )
}

function MaxxAvatar() {
  return (
    <AvatarFrame>
      <path d="M20 122 a40 34 0 0 1 80 0" fill="#cf4b42" />
      <circle cx="60" cy="59" r="23" fill="#f1c69e" />
      <path
        d="M38 54 L32 40 L43 45 L44 30 L52 41 L57 26 L63 40 L70 29 L72 42 L84 36 L79 49 a23 23 0 0 0 -41 5 z"
        fill="#463227"
      />
      <path
        d="M42 48 q8 -5 14 -2 M65 47 l12 4"
        stroke="#3b2f26"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="50" cy="60" r="7" fill="#fff" stroke="#3b2f26" strokeWidth="2" />
      <circle cx="52" cy="62" r="2.6" fill="#2e241c" />
      <circle cx="71" cy="56" r="3.5" fill="#fff" stroke="#3b2f26" strokeWidth="2" />
      <circle cx="71" cy="56" r="1.7" fill="#2e241c" />
      <path d="M44 70 a16 13 0 0 0 32 0 z" fill="#5f2019" />
      <rect x="48" y="70" width="24" height="4" rx="1.5" fill="#fff" />
      <ellipse cx="64" cy="80" rx="7" ry="4" fill="#e2707e" />
      <path d="M86 46 q4 6 0 9 q-4 -3 0 -9" fill="#8fc3e8" />
    </AvatarFrame>
  )
}

const SLIDES = [
  {
    id: 1,
    title: 'Driller Instructor',
    Avatar: DrillerAvatar,
    styleName: 'Brutal Honesty & Zero-tolerance',
    description:
      "This coach doesn't negotiate, doesn't ask how you're feeling, doesn't care about your context. He will challenge you to push beyond comfort zones to achieve your goals - whether you like it or not.",
  },
  {
    id: 2,
    title: 'Bill Burr',
    Avatar: BillBurrAvatar,
    styleName: 'Sarcastic Rants & Tough Love',
    description:
      "This coach will repeat your excuses back to you until you hear how ridiculous they sound. Expect exasperated rants, zero patience for self-pity, and the rare compliment buried under three layers of sarcasm.",
  },
  {
    id: 3,
    title: 'Catholic Guilt',
    Avatar: CatholicGuiltAvatar,
    styleName: 'Shame, Sighs & Redemption',
    description:
      "This coach never raises his voice - he doesn't have to. He simply reminds you of everyone you're letting down, mentions the sacrifices made on your behalf, and lets the guilt do the heavy lifting until you get back to work.",
  },
  {
    id: 4,
    title: 'Mother-in-law',
    Avatar: MotherInLawAvatar,
    styleName: 'Passive-aggression & Pointed Comparisons',
    description:
      "This coach wraps every criticism in a compliment and every compliment in a warning. You'll hear how well everyone else is doing and get gentle questions about your life choices - until you finish the workout just to prove her wrong.",
  },
  {
    id: 5,
    title: 'Retardmaxx',
    Avatar: MaxxAvatar,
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
              <slide.Avatar />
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
