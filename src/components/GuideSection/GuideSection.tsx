import { useEffect, useMemo, useRef, useState } from 'react'
import './GuideSection.css'

type Stat = {
  value: string
  label: string
}

type Feature = {
  title: string
}

function ChevronIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 6.5L14.5 13L8 19.5" stroke="#0178E4" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 6.5L18.5 13L12 19.5" stroke="#0178E4" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function GuideSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [hasBeenRevealed, setHasBeenRevealed] = useState(false)
  const [isTouchMode, setIsTouchMode] = useState(false)

  const features = useMemo<Feature[]>(
    () => [
      { title: 'Digitalizamos tu negocio' },
      { title: 'Implementamos soluciones 100% web' },
      { title: 'Resolvemos tu problemas documentales' },
    ],
    [],
  )

  const stats = useMemo<Stat[]>(
    () => [
      { value: '+50', label: 'Clientes digitalizados' },
      { value: '+80', label: 'Sedes digitalizadas' },
      { value: '+2M', label: 'Folios digitalizados' },
    ],
    [],
  )

  useEffect(() => {
    const mql = window.matchMedia('(hover: none), (pointer: coarse)')
    const update = () => setIsTouchMode(mql.matches || window.innerWidth <= 900)
    update()
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', update)
    } else {
      mql.addListener(update)
    }
    window.addEventListener('resize', update)
    return () => {
      if (typeof mql.removeEventListener === 'function') {
        mql.removeEventListener('change', update)
      } else {
        mql.removeListener(update)
      }
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!isTouchMode) return
    if (hasBeenRevealed) return
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        if (entry.isIntersecting) {
          setHasBeenRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [isTouchMode, hasBeenRevealed])

  return (
    <section
      ref={sectionRef}
      className={`guide-section ${isTouchMode ? 'is-touch' : 'is-desktop'} ${hasBeenRevealed ? 'is-active' : 'is-idle'}`}
      aria-label="Guía"
      onMouseEnter={!isTouchMode ? () => setHasBeenRevealed(true) : undefined}
    >
      <div className="guide-top">
        <div className="guide-topInner">
          <div className="guide-card guide-info">
            <h2 className="guide-title">
              Ofrecemos la mejor <br /> guía para tu negocio
            </h2>
            <ul className="guide-featureList">
              {features.map((feature) => (
                <li key={feature.title} className="guide-feature">
                  <span className="guide-featureIcon" aria-hidden="true">
                    <ChevronIcon />
                  </span>
                  <span className="guide-featureText">{feature.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="guide-card guide-stats" aria-label="Estadísticas">
            {stats.map((stat, index) => (
              <div key={stat.label} className="guide-statRow">
                <span className="guide-statValue">{stat.value}</span>
                <span className="guide-statLabel">{stat.label}</span>
                {index !== stats.length - 1 ? <span className="guide-divider" aria-hidden="true" /> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
