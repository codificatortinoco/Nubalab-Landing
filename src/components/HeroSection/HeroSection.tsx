import heroLogo from '../../assets/Nubalab Logos/LOGO NUBALAB.png'
import heroSliceNarrow from '../../../.figma/image/mquy84fw-x3rqaug.png'
import heroSliceWide from '../../../.figma/image/mquy84g5-cffq9yz.png'
import heroMobileSliceWide from '../../../.figma/image/mquyqo0i-b96cwhc.png'
import heroMobileSliceNarrow from '../../../.figma/image/mquyqo0i-ka92q16.png'
import './HeroSection.css'

function PhoneIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16.4736 7.68762C17.0561 7.68762 17.6148 7.91903 18.0267 8.33095C18.4386 8.74287 18.6701 9.30155 18.6701 9.88409M16.4736 3.29468C18.2212 3.29468 19.8973 3.98892 21.133 5.22467C22.3688 6.46043 23.063 8.13647 23.063 9.88409M5.49124 4.39291H9.88418L12.0806 9.88409L9.33506 11.5314C10.5112 13.9163 12.4414 15.8465 14.8262 17.0226L16.4736 14.277L21.9648 16.4735V20.8664C21.9648 21.449 21.7333 22.0077 21.3214 22.4196C20.9095 22.8315 20.3508 23.0629 19.7683 23.0629C15.4844 22.8026 11.4438 20.9834 8.40906 17.9486C5.37428 14.9138 3.55511 10.8733 3.29477 6.58938C3.29477 6.00684 3.52618 5.44816 3.9381 5.03624C4.35002 4.62433 4.9087 4.39291 5.49124 4.39291Z"
        stroke="currentColor"
        strokeWidth="1.70049"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="55" height="55" viewBox="0 0 55 55" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0 11.3361C0 5.07536 5.07536 0 11.3361 0H43.2476C49.5084 0 54.5837 5.07536 54.5837 11.3361V43.6639C54.5837 49.9246 49.5084 55 43.2476 55H11.3361C5.07535 55 0 49.9246 0 43.6639V11.3361Z"
        fill="#0178E4"
      />
      <path
        d="M19.3608 25.4941V35.5237M19.3608 19.4763V19.4964M27.2919 35.5237V25.4941M35.2231 35.5237V29.5059C35.2231 28.4419 34.8053 27.4215 34.0616 26.6691C33.3179 25.9168 32.3092 25.4941 31.2575 25.4941C30.2057 25.4941 29.1971 25.9168 28.4534 26.6691C27.7097 27.4215 27.2919 28.4419 27.2919 29.5059M9.44681 17.4704C9.44681 15.3424 10.2824 13.3016 11.7698 11.7969C13.2572 10.2921 15.2745 9.44678 17.378 9.44678H37.2058C39.3093 9.44678 41.3266 10.2921 42.814 11.7969C44.3014 13.3016 45.137 15.3424 45.137 17.4704V37.5296C45.137 39.6576 44.3014 41.6984 42.814 43.2032C41.3266 44.7079 39.3093 45.5532 37.2058 45.5532H17.378C15.2745 45.5532 13.2572 44.7079 11.7698 43.2032C10.2824 41.6984 9.44681 39.6576 9.44681 37.5296V17.4704Z"
        stroke="#FFFFFF"
        strokeWidth="3.77871"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="59" height="55" viewBox="0 0 59 55" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0 11.3361C0 5.07536 5.07536 0 11.3361 0H47.0482C53.3089 0 58.3843 5.07536 58.3843 11.3361V43.6419C58.3843 49.9027 53.3089 54.978 47.0482 54.978H11.3361C5.07536 54.978 0 49.9027 0 43.6419V11.3361Z"
        fill="#0178E4"
      />
      <path
        d="M38.1733 18.4031V18.4233M13.2254 19.4126C13.2254 17.2706 14.0665 15.2163 15.5637 13.7017C17.0609 12.1871 19.0915 11.3362 21.2088 11.3362H37.1754C39.2927 11.3362 41.3233 12.1871 42.8205 13.7017C44.3177 15.2163 45.1588 17.2706 45.1588 19.4126V35.5655C45.1588 37.7075 44.3177 39.7618 42.8205 41.2764C41.3233 42.791 39.2927 43.642 37.1754 43.642H21.2088C19.0915 43.642 17.0609 42.791 15.5637 41.2764C14.0665 39.7618 13.2254 37.7075 13.2254 35.5655V19.4126ZM23.2046 27.4891C23.2046 29.0956 23.8354 30.6363 24.9583 31.7723C26.0812 32.9082 27.6041 33.5464 29.1921 33.5464C30.7801 33.5464 32.303 32.9082 33.4259 31.7723C34.5488 30.6363 35.1796 29.0956 35.1796 27.4891C35.1796 25.8826 34.5488 24.3419 33.4259 23.2059C32.303 22.0699 30.7801 21.4317 29.1921 21.4317C27.6041 21.4317 26.0812 22.0699 24.9583 23.2059C23.8354 24.3419 23.2046 25.8826 23.2046 27.4891Z"
        stroke="#FFFFFF"
        strokeWidth="3.77871"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="55" height="55" viewBox="0 0 55 55" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0 11.3361C0 5.07536 5.07536 0 11.3361 0H43.2476C49.5084 0 54.5837 5.07536 54.5837 11.3361V43.6639C54.5837 49.9246 49.5084 55 43.2476 55H11.3361C5.07535 55 0 49.9246 0 43.6639V11.3361Z"
        fill="#0178E4"
      />
      <path
        d="M45.137 19.3106V27.4032C41.5404 27.0421 38.1109 25.6882 35.2231 23.4893V32.5166C35.2226 34.9663 34.54 37.3663 33.2536 39.4416C31.9672 41.517 30.129 43.1837 27.9496 44.2509C25.7701 45.318 23.3377 45.7425 20.9309 45.4756C18.524 45.2087 16.2402 44.2613 14.341 42.7419C12.4418 41.2224 11.004 39.1924 10.1924 36.8845C9.38084 34.5765 9.22826 32.0839 9.75217 29.6923C10.2761 27.3006 11.4553 25.1067 13.1547 23.3617C14.854 21.6168 17.0049 20.3915 19.3608 19.8262V28.5045C18.6848 29.0174 18.1497 29.6966 17.8062 30.4777C17.4626 31.2587 17.3221 32.1156 17.398 32.967C17.4739 33.8184 17.7636 34.6361 18.2397 35.3424C18.7158 36.0486 19.3624 36.62 20.1181 37.0024C20.8739 37.3847 21.7137 37.5652 22.5578 37.5268C23.4019 37.4883 24.2222 37.2322 24.941 36.7828C25.6598 36.3334 26.253 35.7055 26.6645 34.9589C27.076 34.2122 27.2919 33.3715 27.2919 32.5166V9.44678H35.3877C35.8005 11.911 36.9608 14.1844 38.7076 15.9517C40.4544 17.7191 42.7014 18.8929 45.137 19.3106Z"
        stroke="#FFFFFF"
        strokeWidth="3.77871"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const heroSocialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/nubalab/',
    Icon: LinkedInIcon,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/nubalab.cloud/',
    Icon: InstagramIcon,
  },
  {
    label: 'TikTok',
    href: '',
    Icon: TikTokIcon,
  },
] as const

export default function HeroSection() {
  return (
    <section className="hero-section" aria-label="Hero">
      <div className="hero-canvas">
        <div className="hero-topBoard" aria-hidden="true" />

        <div className="hero-brand">
          <span className="hero-brandTab" aria-hidden="true" />
          <img className="hero-brandImage" src={heroLogo} alt="Nubalab" />
        </div>

        <a className="hero-phone" href="tel:+573113949939">
          <span className="hero-phoneIcon" aria-hidden="true">
            <PhoneIcon />
          </span>
          <span className="hero-phoneText">+57 311 394 9939</span>
        </a>

        <div className="hero-lowerRow">
          <div className="hero-copy">
            <h1 className="hero-title">Digitalizamos tus documentos</h1>
            <p className="hero-subtitle">
              Desarrollamos plataformas 100% web que digitalizan las principales
              necesidades administrativas de las empresas.
            </p>
          </div>

          <div className="hero-right">
            <div className="hero-actions">
              <a className="hero-contact" href="#contacto">
                Contactanos
              </a>

              <div className="hero-social">
                {heroSocialLinks.map(({ label, href, Icon }) =>
                  href ? (
                    <a
                      key={label}
                      className="hero-socialLink"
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
                      className="hero-socialLink is-disabled"
                      aria-label={`${label} pendiente`}
                    >
                      <Icon />
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="hero-sidebars" aria-hidden="true">
              <div className="hero-sidebarFrame hero-sidebarWideFrame">
                <img className="hero-sidebarImage hero-sidebarWideImage" src={heroSliceWide} alt="" />
              </div>
              <div className="hero-sidebarFrame hero-sidebarNarrowFrame">
                <img className="hero-sidebarImage hero-sidebarNarrowImage" src={heroSliceNarrow} alt="" />
              </div>
            </div>

            <div className="hero-sidebarsMobile" aria-hidden="true">
              <img className="hero-sidebarMobileImage hero-sidebarMobileWide" src={heroMobileSliceWide} alt="" />
              <img className="hero-sidebarMobileImage hero-sidebarMobileNarrow" src={heroMobileSliceNarrow} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
