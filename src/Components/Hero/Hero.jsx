import { useEffect, useRef } from 'react'
import './Hero.css'
import heroPhoto from '../../assets/HeroPhotos/hero-sample.webp'

const MAX_TILT = 8
const MAX_SHIFT = 14
const MOCKMENTOR_URL = 'https://mockmentor-flame.vercel.app/'
const ACCIDENTS_URL = 'https://open-data-road-accidents.onrender.com'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

const Hero = () => {
  const heroRef = useRef(null)
  const showcaseRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const showcase = showcaseRef.current
    if (!hero || !showcase) return

    const canTrack = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    )
    if (!canTrack.matches) return

    let frame = 0

    const handleMove = (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = showcase.getBoundingClientRect()
        const dx = clamp((event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2), -1, 1)
        const dy = clamp((event.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2), -1, 1)

        showcase.style.setProperty('--tilt-x', `${-dy * MAX_TILT}deg`)
        showcase.style.setProperty('--tilt-y', `${dx * MAX_TILT}deg`)
        showcase.style.setProperty('--shift-x', `${-dx * MAX_SHIFT}px`)
        showcase.style.setProperty('--shift-y', `${-dy * MAX_SHIFT}px`)
      })
    }

    const handleLeave = () => {
      cancelAnimationFrame(frame)
      showcase.style.setProperty('--tilt-x', '0deg')
      showcase.style.setProperty('--tilt-y', '0deg')
      showcase.style.setProperty('--shift-x', '0px')
      showcase.style.setProperty('--shift-y', '0px')
    }

    hero.addEventListener('pointermove', handleMove)
    hero.addEventListener('pointerleave', handleLeave)
    return () => {
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', handleMove)
      hero.removeEventListener('pointerleave', handleLeave)
    }
  }, [])

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">M.Sc. Web Engineering, TU Chemnitz</p>
          <h1 className="hero__name">Thalka<br />Yashwanth</h1>
          <p className="hero__title">Frontend and Full-Stack Web Developer</p>
          <p className="hero__bio">
            I build full-stack web apps with React, Next.js, Node.js and PostgreSQL,
            from the database to the interface.
          </p>

          <dl className="hero__facts">
            <div className="hero__fact">
              <dt>Looking for</dt>
              <dd>Werkstudent and internship roles in Germany</dd>
            </div>
            <div className="hero__fact">
              <dt>Availability</dt>
              <dd>20 hours per week, available now</dd>
            </div>
            <div className="hero__fact">
              <dt>Location</dt>
              <dd>Chemnitz, open to relocate</dd>
            </div>
            <div className="hero__fact">
              <dt>Languages</dt>
              <dd>English fluent, German B1</dd>
            </div>
          </dl>

          <div className="hero__ctas">
            <a href="#projects" className="hero__cta hero__cta--primary">View projects</a>
            <a href="mailto:thalka.yashwanth.dev@gmail.com" className="hero__cta hero__cta--secondary">Email me</a>
          </div>
          <div className="hero__links">
            <a href="https://github.com/Yashwanth2424" target="_blank" rel="noopener noreferrer" className="hero__link">
              GitHub
            </a>
            <a href="https://linkedin.com/in/thalka-yashwanth" target="_blank" rel="noopener noreferrer" className="hero__link">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero__showcase" ref={showcaseRef}>
          <a
            href={ACCIDENTS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__chip hero__chip--top"
          >
            Road Accidents Platform, live
          </a>
          <div className="hero__photo">
            <img
              src={heroPhoto}
              alt="Portrait of Thalka Yashwanth"
              className="hero__photo-image"
              width="1024"
              height="987"
              fetchPriority="high"
            />
          </div>
          <a
            href={MOCKMENTOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__chip hero__chip--bottom"
          >
            <span className="hero__status-dot" aria-hidden="true"></span>
            MockMentor, live
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
