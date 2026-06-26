import { useEffect, useRef, useState, type CSSProperties } from 'react'
import sergioPhoto from '../../assets/Team members/Sergio.jpeg'
import alejandroPhoto from '../../assets/Team members/Alejandro.png'
import fredyPhoto from '../../assets/Team members/Fredy.png'
import jorgePhoto from '../../assets/Team members/Jorge.png'
import marioPhoto from '../../assets/Team members/Mario.png'
import './TeamSection.css'

const teamMembers = [
  {
    id: 'sergio',
    name: 'Sergio Luis Tinoco',
    role: 'CEO',
    email: 'sergio@nubalab.co',
    contactHref: '',
    accent: '#385ef5',
    imageSrc: sergioPhoto,
    top: 0,
    left: 0,
    stackRotation: -37,
    stackZIndex: 3,
  },
  {
    id: 'laura',
    name: 'Alejandro Tinoco',
    role: 'Director juridico',
    email: 'laura@nubalab.co',
    contactHref: '',
    accent: '#8a38f5',
    imageSrc: alejandroPhoto,
    top: 109,
    left: 269,
    stackRotation: 17,
    stackZIndex: 4,
  },
  {
    id: 'camilo',
    name: 'Fredy Muñoz',
    role: 'Gerente de producto',
    email: 'camilo@nubalab.co',
    contactHref:
      'https://www.linkedin.com/in/fredy-mu%C3%B1oz-de-la-hoz-68ab73163?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    accent: '#38f561',
    imageSrc: fredyPhoto,
    top: 13,
    left: 538,
    stackRotation: 37,
    stackZIndex: 5,
  },
  {
    id: 'mariana',
    name: 'Jorge Arturo Mendoza',
    role: 'Asesor de imagen',
    email: 'mariana@nubalab.co',
    contactHref: '',
    accent: '#f5c938',
    imageSrc: jorgePhoto,
    top: 134,
    left: 807,
    stackRotation: 0,
    stackZIndex: 1,
  },
  {
    id: 'daniel',
    name: 'Oscar Mario A. Sanchez',
    role: 'Ingeniero MID',
    email: 'daniel@nubalab.co',
    contactHref: '',
    accent: '#f53838',
    imageSrc: marioPhoto,
    top: 78,
    left: 1076,
    stackRotation: 0,
    stackZIndex: 1,
  },
] as const

const touchLeftMembers = [teamMembers[0], teamMembers[2], teamMembers[4]]
const touchRightMembers = [teamMembers[1], teamMembers[3]]
type TeamMember = (typeof teamMembers)[number]

const getMemberContactProps = (member: TeamMember) => {
  const href = member.contactHref.trim()

  if (!href) {
    return null
  }

  const isExternalLink = /^https?:\/\//.test(href)

  return {
    href,
    target: isExternalLink ? '_blank' : undefined,
    rel: isExternalLink ? 'noreferrer' : undefined,
  }
}

const renderMemberContactButton = (member: TeamMember, className: string) => {
  const contactProps = getMemberContactProps(member)

  if (!contactProps) {
    return (
      <span className={`${className} is-disabled`} aria-disabled="true">
        Contactar
      </span>
    )
  }

  return (
    <a className={className} {...contactProps}>
      Contactar
    </a>
  )
}

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeMemberId, setActiveMemberId] = useState<string | null>(null)
  const [isHoverCapable, setIsHoverCapable] = useState(true)
  const [isMobileViewport, setIsMobileViewport] = useState(false)
  const [touchStep, setTouchStep] = useState<1 | 2 | 3 | 4>(1)
  const touchTimersRef = useRef<number[]>([])
  const isTouch = !isHoverCapable || isMobileViewport

  useEffect(() => {
    if (typeof window === 'undefined') return

    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const mobileQuery = window.matchMedia('(max-width: 900px)')
    const update = () => {
      setIsHoverCapable(hoverQuery.matches)
      setIsMobileViewport(mobileQuery.matches)
    }
    update()

    hoverQuery.addEventListener('change', update)
    mobileQuery.addEventListener('change', update)
    return () => {
      hoverQuery.removeEventListener('change', update)
      mobileQuery.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!isTouch) return
    const target = sectionRef.current
    if (!target) return

    const clearTimers = () => {
      touchTimersRef.current.forEach((timerId) => window.clearTimeout(timerId))
      touchTimersRef.current = []
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          clearTimers()
          setTouchStep(1)
          touchTimersRef.current.push(
            window.setTimeout(() => setTouchStep(2), 360),
            window.setTimeout(() => setTouchStep(3), 920),
            window.setTimeout(() => setTouchStep(4), 1560)
          )
        } else {
          clearTimers()
          setTouchStep(1)
          setActiveMemberId(null)
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(target)
    return () => {
      clearTimers()
      observer.disconnect()
    }
  }, [isTouch])

  const sectionStateClass = isTouch
    ? `touch-step-${touchStep}`
    : isExpanded
      ? 'is-expanded'
      : 'is-prehover'

  return (
    <section
      ref={sectionRef}
      className={`team-section ${sectionStateClass} ${
        isTouch ? 'is-touch' : 'is-desktop'
      }`}
      aria-labelledby="team-title"
      onMouseEnter={
        !isTouch
          ? () => {
              setIsExpanded(true)
            }
          : undefined
      }
      onMouseLeave={
        !isTouch
          ? () => {
              setIsExpanded(false)
              setActiveMemberId(null)
            }
          : undefined
      }
    >
      <div className="team-heading">
        <h2 id="team-title">Nuestro equipo</h2>
      </div>

      {isTouch ? (
        <div className="team-touch-stage" role="list" aria-label="Miembros del equipo">
          <div className="team-touch-col team-touch-col-left">
            {touchLeftMembers.map((member) => (
              <article key={member.id} className="team-touch-card" role="listitem">
                <div className="team-touch-rectWrap">
                  <div className="team-touch-rect" style={{ background: member.accent }}>
                    <img
                      className="team-touch-image"
                      src={member.imageSrc}
                      alt={member.name}
                    />
                  </div>
                </div>
                <div className="team-touch-meta">
                  <p className="team-touch-name">{member.name}</p>
                  <p className="team-touch-role">{member.role}</p>
                  {renderMemberContactButton(member, 'team-touch-button')}
                </div>
              </article>
            ))}
          </div>

          <div className="team-touch-col team-touch-col-right">
            {touchRightMembers.map((member) => (
              <article key={member.id} className="team-touch-card" role="listitem">
                <div className="team-touch-rectWrap">
                  <div className="team-touch-rect" style={{ background: member.accent }}>
                    <img
                      className="team-touch-image"
                      src={member.imageSrc}
                      alt={member.name}
                    />
                  </div>
                </div>
                <div className="team-touch-meta">
                  <p className="team-touch-name">{member.name}</p>
                  <p className="team-touch-role">{member.role}</p>
                  {renderMemberContactButton(member, 'team-touch-button')}
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="team-stage" role="list" aria-label="Miembros del equipo">
          {teamMembers.map((member, index) => {
            const isActive = activeMemberId === member.id

            return (
              <article
                key={member.id}
                className={`team-card ${isActive ? 'is-active' : ''}`}
                role="listitem"
                tabIndex={0}
                style={
                  {
                    '--card-color': member.accent,
                    '--card-top': `${member.top}px`,
                    '--card-left': `${member.left}px`,
                    '--stack-rotation': `${member.stackRotation}deg`,
                    '--stack-z-index': member.stackZIndex,
                    '--card-index': index,
                  } as CSSProperties
                }
                onMouseEnter={
                  !isTouch
                    ? () => {
                        setIsExpanded(true)
                        setActiveMemberId(member.id)
                      }
                    : undefined
                }
                onFocus={
                  !isTouch
                    ? () => {
                        setIsExpanded(true)
                        setActiveMemberId(member.id)
                      }
                    : () => setIsExpanded(true)
                }
              >
                <div className="team-card-block" style={{ background: member.accent }}>
                  <img className="team-card-image" src={member.imageSrc} alt={member.name} />
                </div>
                <div className="team-card-meta">
                  <p className="team-card-name">{member.name}</p>
                  <p className="team-card-role">{member.role}</p>
                  {renderMemberContactButton(member, 'team-card-button')}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}

