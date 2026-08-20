import { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCards } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-cards'
import './Persona.css'

import drillAvatar from '../assets/personas/drill-instructor.jpg'
import billBurrAvatar from '../assets/personas/bill-burr.jpg'
import catholicGuiltAvatar from '../assets/personas/catholic-guilt.jpg'
import motherInLawAvatar from '../assets/personas/mother-in-law.jpg'
import maxxAvatar from '../assets/personas/retardmaxx.jpg'
import stutzAvatar from '../assets/personas/phil-stutz.jpg'
import tigerMomAvatar from '../assets/personas/tiger-mom.jpg'
import tuckerAvatar from '../assets/personas/malcolm-tucker.jpg'
import pennywiseAvatar from '../assets/personas/pennywise.jpg'

import stutzVoice from '../assets/voices/phil-stutz.mp3'

const SLIDES = [
  {
    id: 1,
    title: 'Drill Instructor',
    avatar: drillAvatar,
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
  {
    id: 6,
    title: 'Phil Stutz',
    avatar: stutzAvatar,
    styleName: 'Blunt Compassion & Radical Action',
    voice: stutzVoice,
    description:
      "This coach won't spend an hour on your childhood - he names the part of you that's sabotaging you and hands you something to do about it right now. Expect pain reframed as the doorway, excuses cut off mid-sentence, and a gravelly reminder that every rep counts even when it feels pointless.",
  },
  {
    id: 7,
    title: 'Tiger Mom',
    avatar: tigerMomAvatar,
    styleName: 'Relentless Standards & Earned Approval',
    description:
      "This coach doesn't congratulate you on second place - she asks what went wrong. Your best effort is treated as the baseline, there's always someone else's child doing more, and talent is dismissed as the excuse people use for not practising. Approval exists, but you'll have to earn it twice.",
  },
  {
    id: 8,
    title: 'Malcolm Tucker',
    avatar: tuckerAvatar,
    styleName: 'Incandescent Rage & Impossible Deadlines',
    description:
      "This coach communicates entirely in ultimatums, delivered at volume, with profanity inventive enough that you'll almost admire it. Every task is already late, every excuse is treated as a career-ending admission, and the sheer terror of disappointing him will move you faster than any pep talk ever managed.",
  },
  {
    id: 9,
    title: 'Pennywise',
    avatar: pennywiseAvatar,
    styleName: 'Gleeful Menace & Weaponised Fear',
    description:
      "This coach already knows exactly what frightens you - he's been paying attention. Expect a sing-song carnival voice, a grin that never quite reaches the eyes, and encouragement pitched somewhere between a party invitation and a threat. Skip a session and he'll remind you that everything floats down here, your excuses included.",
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

function StopIcon() {
  return (
    <svg className="persona-voice-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
    </svg>
  )
}

function Persona() {
  const swiperRef = useRef(null)
  const audioRef = useRef(null)
  const loadedVoiceRef = useRef(null)
  const dragStartXRef = useRef(null)
  const [playingId, setPlayingId] = useState(null)
  // Live horizontal drag offset while the front card is being swiped, plus a
  // one-shot direction when the nope/like buttons are clicked instead of dragged
  const [dragX, setDragX] = useState(0)
  const [flashDirection, setFlashDirection] = useState(null)

  // One shared element for every card, so starting a sample always cuts off
  // whichever one was already playing
  function getAudio() {
    if (!audioRef.current) {
      audioRef.current = new Audio()
      audioRef.current.addEventListener('ended', () => setPlayingId(null))
    }
    return audioRef.current
  }

  function stopVoice() {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.currentTime = 0
    }
    setPlayingId(null)
  }

  function toggleVoice(slide) {
    if (!slide.voice) return
    if (playingId === slide.id) {
      stopVoice()
      return
    }

    const audio = getAudio()
    audio.pause()
    // Compare against what we assigned, not audio.src — the getter hands back
    // an absolute URL that never matches the bundler's path
    if (loadedVoiceRef.current !== slide.voice) {
      audio.src = slide.voice
      loadedVoiceRef.current = slide.voice
    }
    audio.currentTime = 0
    setPlayingId(slide.id)
    // Rejects if the browser blocks playback or the file won't decode
    audio.play().catch(() => setPlayingId(null))
  }

  // Chrome won't hit-test into the cards effect's preserve-3d subtree, so a real
  // click on the card never reaches the button - the slides are invisible to
  // pointer events and the wrapper swallows the hit. Swiper still reports the tap
  // on the container (and only when it wasn't a swipe), so resolve it by geometry.
  // Browsers that hit-test correctly deliver the click to the button itself, and
  // the composedPath check below leaves those alone.
  function handleDeckTap(swiper, event) {
    const button = swiper.el.querySelector('.swiper-slide-active .persona-voice')
    if (!button || button.disabled) return
    if (event.composedPath?.().includes(button)) return

    // getBoundingClientRect on anything inside a slide reports garbage while the
    // deck is settling, so build the hit box from the deck (a plain, untransformed
    // element) plus the button's layout offsets. The front card sits flush with
    // the deck box, so the two line up.
    const deck = swiper.el.getBoundingClientRect()
    const left = deck.left + button.offsetLeft
    const top = deck.top + button.offsetTop
    const { clientX: x, clientY: y } = event
    if (x < left || x > left + button.offsetWidth) return
    if (y < top || y > top + button.offsetHeight) return

    const slide = SLIDES.find((s) => s.id === Number(button.dataset.voiceId))
    if (slide) toggleVoice(slide)
  }

  useEffect(() => () => audioRef.current?.pause(), [])

  // Track the front card's live horizontal drag so the NOPE/LIKE stamps can
  // fade in as the user swipes, mirroring the swipe-left-nope / swipe-right-like
  // Figma screens. Swiper normalizes touch and mouse events, so a single
  // clientX read covers both.
  function handleTouchStart(swiper, event) {
    dragStartXRef.current = event.touches ? event.touches[0].clientX : event.clientX
  }

  function handleTouchMove(swiper, event) {
    if (dragStartXRef.current == null) return
    const clientX = event.touches ? event.touches[0].clientX : event.clientX
    setDragX(clientX - dragStartXRef.current)
  }

  function handleTouchEnd() {
    dragStartXRef.current = null
    setDragX(0)
  }

  // The action buttons trigger the same stamp treatment as a drag, flashed at
  // full opacity for the length of the slide transition
  function triggerAction(direction) {
    setFlashDirection(direction)
    if (direction === 'nope') swiperRef.current?.slidePrev()
    else swiperRef.current?.slideNext()
    window.setTimeout(() => setFlashDirection(null), 260)
  }

  const dragProgress = Math.min(Math.abs(dragX) / 90, 1)
  const nopeOpacity = flashDirection === 'nope' ? 1 : dragX < 0 ? dragProgress : 0
  const likeOpacity = flashDirection === 'like' ? 1 : dragX > 0 ? dragProgress : 0

  return (
    <section className="persona">
      <div className="persona-deck-wrap">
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
        onSlideChange={() => {
          stopVoice()
          setDragX(0)
        }}
        onClick={handleDeckTap}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onSwiper={(swiper) => {
          swiperRef.current = swiper
          // Slides can finish mounting after Swiper's first paint, losing the
          // cards-effect transforms; repaint once React has committed. Re-read
          // the instance off the DOM node rather than trusting this closure's
          // `swiper` - StrictMode's double-invoke can leave it pointing at an
          // instance that already got torn down by the time the frame fires.
          const container = swiper.el
          requestAnimationFrame(() => requestAnimationFrame(() => container.swiper?.update()))
        }}
      >
        {/* Slides rendered twice: Swiper's loop mode needs more slides than
            the cards effect reserves for the loop buffer, or it misbehaves */}
        {[...SLIDES, ...SLIDES].map((slide, i) => (
          <SwiperSlide key={`${slide.id}-${i}`} className="persona-card">
            <article className="persona-card-body">
              <img className="persona-avatar" src={slide.avatar} alt="" draggable="false" />
              <h2 className="persona-title">{slide.title}</h2>
              <div className="persona-voice-row">
                <button
                  type="button"
                  className="persona-voice"
                  data-voice-id={slide.id}
                  disabled={!slide.voice}
                  aria-label={
                    playingId === slide.id
                      ? `Stop ${slide.title} voice sample`
                      : `Play ${slide.title} voice sample`
                  }
                  onClick={() => toggleVoice(slide)}
                >
                  {playingId === slide.id ? <StopIcon /> : <SpeakerIcon />}
                </button>
                <span className="persona-voice-label">
                  {slide.voice ? 'Listen to their voice sample' : 'Voice sample coming soon'}
                </span>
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

      <div className="persona-stamp persona-stamp-nope" style={{ opacity: nopeOpacity }} aria-hidden="true">
        Nope
      </div>
      <div className="persona-stamp persona-stamp-like" style={{ opacity: likeOpacity }} aria-hidden="true">
        Like
      </div>
      </div>

      <div className="persona-actions">
        <button
          type="button"
          className="persona-action persona-action-nope"
          aria-label="Previous card"
          onClick={() => triggerAction('nope')}
        >
          ✕
        </button>
        <button
          type="button"
          className="persona-action persona-action-like"
          aria-label="Next card"
          onClick={() => triggerAction('like')}
        >
          ♥
        </button>
      </div>
    </section>
  )
}

export default Persona
