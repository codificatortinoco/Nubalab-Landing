import './Frame25Footer.css'

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.1.36 2.27.55 3.47.55a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.3 21 3 13.7 3 4a1 1 0 0 1 1-1h3.51a1 1 0 0 1 1 1c0 1.2.19 2.37.55 3.47a1 1 0 0 1-.24 1.01l-2.2 2.31Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m4 8 8 6 8-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s-6-4.9-6-10a6 6 0 1 1 12 0c0 5.1-6 10-6 10Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 10v7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 7.5h.01" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M12 17v-4a2 2 0 0 1 4 0v4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 10v7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  )
}

function TiktokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M14 4c.7 2 2.3 3.6 4.3 4.2v3.1a7.1 7.1 0 0 1-4.3-1.5v5.3a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v3.2a2.6 2.6 0 1 0 1.7 2.4V4H14Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/nubalab/', Icon: LinkedinIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/nubalab.cloud/', Icon: InstagramIcon },
  { label: 'TikTok', href: '', Icon: TiktokIcon },
]

export default function Frame25Footer() {
  return (
    <footer className="frame25-footer" id="contacto" aria-label="Pie de pagina">
      <div className="frame25-footerInner">
        <section className="frame25-footerBlock frame25-footerSubscribe" aria-labelledby="footer-subscribe-title">
          <h2 id="footer-subscribe-title" className="frame25-footerTitle">
            Suscribete para mas informacion
          </h2>

          <form className="frame25-footerForm">
            <label className="frame25-footerLabel" htmlFor="footer-email">
              Email*
            </label>
            <div className="frame25-footerFormRow">
              <input
                id="footer-email"
                className="frame25-footerInput"
                type="email"
                name="email"
                autoComplete="email"
                aria-label="Email"
              />
              <button className="frame25-footerSubmit" type="button">
                Suscribirse
              </button>
            </div>
          </form>
        </section>

        <section className="frame25-footerBlock frame25-footerContact" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title" className="frame25-footerTitle">
            <span className="frame25-footerTitleLong">Informacion de contacto</span>
            <span className="frame25-footerTitleShort">Contacto</span>
          </h2>
          <div className="frame25-footerInfoList">
            <a className="frame25-footerInfoItem" href="tel:+573113949939">
              <span className="frame25-footerIcon">
                <PhoneIcon />
              </span>
              <span>+57 311 394 9939</span>
            </a>
            <a className="frame25-footerInfoItem" href="mailto:info@nubalab.co">
              <span className="frame25-footerIcon">
                <MailIcon />
              </span>
              <span>info@nubalab.co</span>
            </a>
          </div>
        </section>

        <section className="frame25-footerBlock frame25-footerLocation" aria-labelledby="footer-location-title">
          <h2 id="footer-location-title" className="frame25-footerTitle">
            <span className="frame25-footerTitleLong">Ubicacion y oficina</span>
            <span className="frame25-footerTitleShort">Ubicacion</span>
          </h2>
          <div className="frame25-footerInfoList">
            <p className="frame25-footerInfoItem is-static">
              <span className="frame25-footerIcon">
                <MapPinIcon />
              </span>
              <span>Cra 52#82-263 BAQ-COL</span>
            </p>
          </div>
        </section>

        <section className="frame25-footerBlock frame25-footerSocial" aria-labelledby="footer-social-title">
          <h2 id="footer-social-title" className="frame25-footerTitle">
            Redes sociales
          </h2>
          <div className="frame25-footerSocialRow">
            {socialLinks.map(({ label, href, Icon }) => (
              href ? (
                <a
                  key={label}
                  className="frame25-footerSocialLink"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ) : (
                <span
                  key={label}
                  className="frame25-footerSocialLink is-disabled"
                  aria-label={`${label} pendiente`}
                >
                  <Icon />
                </span>
              )
            ))}
          </div>
        </section>
      </div>
    </footer>
  )
}
