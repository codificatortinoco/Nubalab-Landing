import { useEffect, useMemo, useRef, useState } from 'react'
import './CollabSection.css'

type CollabLogo = {
  id: string
  src: string
  alt: string
  frameClassName: string
  imageClassName: string
  assetFrameClassName: string
}

const logoModules = import.meta.glob('../../assets/Carrusel/*.{png,jpg,jpeg,svg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const frameClassNames = ['frame32', 'frame34', 'frame39', 'frame35', 'frame36', 'frame37', 'frame38']
const imageClassNames = ['image5', 'image4', 'image6', 'image3', 'image2', 'image7', 'image1']

const collabLogos: CollabLogo[] = Object.entries(logoModules)
  .sort(([pathA], [pathB]) => {
    const getOrder = (path: string) => {
      const fileName = path.split('/').pop() ?? path
      const match = fileName.match(/(\d+)/)
      return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER
    }

    return getOrder(pathA) - getOrder(pathB) || pathA.localeCompare(pathB)
  })
  .slice(0, 7)
  .map(([path, src], index) => {
    const fileName = path.split('/').pop() ?? `logo-${index + 1}`
    const frameMatch = fileName.match(/(\d+)/)
    const assetFrameNumber = frameMatch ? Number(frameMatch[1]) : index + 1

    return {
      id: fileName,
      src,
      alt: `Cliente ${index + 1}`,
      frameClassName: frameClassNames[index] ?? 'frame32',
      imageClassName: imageClassNames[index] ?? 'image5',
      assetFrameClassName: `asset-frame-${assetFrameNumber}`,
    }
  })

export default function CollabSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const revealTimerRef = useRef<number | null>(null)
  const [isActive, setIsActive] = useState(false)
  const marqueeGroups = useMemo(() => [collabLogos, collabLogos], [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || isActive) return

    const clearRevealTimer = () => {
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current)
        revealTimerRef.current = null
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return

        if (entry.isIntersecting) {
          clearRevealTimer()
          revealTimerRef.current = window.setTimeout(() => {
            setIsActive(true)
            observer.disconnect()
          }, 520)
        } else {
          clearRevealTimer()
          setIsActive(false)
          return
        }

        if (isActive) {
          observer.disconnect()
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(section)
    return () => {
      clearRevealTimer()
      observer.disconnect()
    }
  }, [isActive])

  return (
    <section
      ref={sectionRef}
      className={`collab-section ${isActive ? 'is-active' : 'is-hidden'}`}
      aria-labelledby="collab-title"
    >
      <div className="collab-anchor" aria-hidden="true" />
      <div className="collab-reveal">
        <div className="collab-card">
          <p id="collab-title" className="collab-title">
            Conoce nuestros clientes
          </p>

          <div className="collab-carousel">
            <div className="collab-track" role="list" aria-label="Clientes">
              {marqueeGroups.map((group, groupIndex) => (
                <div
                  key={`group-${groupIndex + 1}`}
                  className="collab-group"
                  aria-hidden={groupIndex === 1}
                >
                  {group.map((logo) => (
                    <div key={`${groupIndex}-${logo.id}`} className={`collab-frame ${logo.frameClassName}`} role="listitem">
                      <img
                        src={logo.src}
                        alt={groupIndex === 0 ? logo.alt : ''}
                        aria-hidden={groupIndex === 1}
                        className={`collab-image ${logo.imageClassName} ${logo.assetFrameClassName}`}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="collab-divider" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
