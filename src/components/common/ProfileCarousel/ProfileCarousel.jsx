import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import linkedinImage from '../../../assets/images/perfil-linkedin.png'
import workanaImage from '../../../assets/images/perfil-workana.png'
import freelasImage from '../../../assets/images/99freelas-perfil.png'
import { contactConfig } from '../../../data/contact'
import useLanguage from '../../../hooks/useLanguage'
import './ProfileCarousel.css'

const profiles = [
  { name: 'LinkedIn', image: linkedinImage, url: contactConfig.linkedinUrl },
  { name: 'Workana', image: workanaImage, url: 'https://www.workana.com/freelancer/3199be5694edba56ec69acfbb13409bc' },
  { name: '99freelas', image: freelasImage, url: 'https://www.99freelas.com.br/user/lucas-henrique-1796113640848' },
]

// Keep a neighboring profile visible on both sides during the loop.
const slides = [...profiles.slice(-2), ...profiles, ...profiles.slice(0, 2)]
const firstProfile = 2
const lastProfile = firstProfile + profiles.length - 1

function centeredOffset(track, slide) {
  return slide.offsetLeft + (slide.offsetWidth - track.clientWidth) / 2
}

function closestSlide(track) {
  return Array.from(track.children).reduce((closest, slide, index) => {
    const distance = Math.abs(centeredOffset(track, slide) - track.scrollLeft)
    return distance < closest.distance ? { index, distance } : closest
  }, { index: 0, distance: Infinity }).index
}

export default function ProfileCarousel() {
  const { language } = useLanguage()
  const english = language === 'en'
  const id = useId()
  const trackRef = useRef(null)
  const [active, setActive] = useState(firstProfile)

  useLayoutEffect(() => {
    const track = trackRef.current
    track.scrollLeft = centeredOffset(track, track.children[firstProfile])
  }, [])

  useEffect(() => {
    const track = trackRef.current
    let timer

    function wrap() {
      const index = closestSlide(track)
      if (index < firstProfile || index > lastProfile) {
        const original = index < firstProfile ? index + profiles.length : index - profiles.length
        track.scrollLeft = centeredOffset(track, track.children[original])
        setActive(original)
      }
    }

    function update() {
      setActive(closestSlide(track))
      if ('onscrollend' in track) return
      window.clearTimeout(timer)
      timer = window.setTimeout(wrap, 160)
    }

    track.addEventListener('scroll', update, { passive: true })
    track.addEventListener('scrollend', wrap)
    return () => {
      track.removeEventListener('scroll', update)
      track.removeEventListener('scrollend', wrap)
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <section className="profile-carousel" aria-labelledby={id}>
      <h3 id={id} className="text-h3">
        {english ? 'You can also find me on these 3 platforms' : 'Podes me encontrar também nessas 3 opções'}
      </h3>
      <div className="profile-carousel-track" ref={trackRef} tabIndex={0} role="group" aria-labelledby={id}>
        {slides.map(({ name, image, url }, index) => {
          const duplicate = index < firstProfile || index > lastProfile
          return (
            <a
              key={index}
              className="profile-carousel-slide"
              data-active={index === active}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-hidden={duplicate || undefined}
              tabIndex={duplicate ? -1 : undefined}
            >
              <img
                src={image}
                alt={english ? `Profile on ${name} (opens in a new tab)` : `Perfil no ${name} (abre numa nova aba)`}
                draggable={false}
              />
            </a>
          )
        })}
      </div>
    </section>
  )
}
