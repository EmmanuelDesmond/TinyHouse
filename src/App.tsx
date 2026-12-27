import { useEffect, useState, useCallback, useRef } from 'react'
import './index.css'

const WA_URL = 'https://wa.me/15095784628?s=t'
const PHONE   = '+1 (509) 578-4628'

const HERO_IMAGES = [
  '/images/house-1.jpeg',
  '/images/house-2.jpeg',
  '/images/house-3.jpeg',
  '/images/house-4.jpeg',
  '/images/house-5.jpeg',
  '/images/house-6.jpeg',
]

/* ─── DATA ─────────────────────────────────────────────── */
const houses = [
  {
    id: 1,
    image: '/images/house-2.jpeg',
    tag: 'Model A',
    name: 'Pitched-Roof Cabin',
    desc: 'Dark exterior cladding, pitched roof, covered front porch with steps, and elegant glass double entrance doors.',
    details: [
      { label: 'Roof Type', value: 'Pitched / Gable' },
      { label: 'Exterior', value: 'Dark cladding panels' },
      { label: 'Entrance', value: 'Glass double doors' },
      { label: 'Porch', value: 'Covered front porch with steps' },
      { label: 'Windows', value: 'Side & front casement windows' },
      { label: 'Shipping', value: 'Flatbed truck + crane-lift' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Living & kitchenette area', 'Furnished bedroom', 'Bathroom with glass shower', 'Wall-mounted AC unit', 'Electrical fittings'],
    highlight: 'Best seller — most popular for residential use.',
  },
  {
    id: 2,
    image: '/images/house-3.jpeg',
    tag: 'Model B',
    name: 'Wood-Clad Modular',
    desc: 'Warm wood-tone exterior siding with dark frame accents, front deck, and generous glass openings for natural light.',
    details: [
      { label: 'Exterior', value: 'Warm wood-tone siding' },
      { label: 'Frame Accents', value: 'Dark structural framing' },
      { label: 'Entrance', value: 'Glass double doors' },
      { label: 'Deck', value: 'Front deck / porch' },
      { label: 'Natural Light', value: 'Large side windows' },
      { label: 'Shipping', value: 'Flatbed truck + crane-lift' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Open-plan living area', 'Full kitchen cabinetry', 'Furnished bedroom with desk', 'Bathroom & vanity', 'Hanging rack & storage'],
    highlight: 'Fan favourite for its warm, natural aesthetic.',
  },
  {
    id: 3,
    image: '/images/house-4.jpeg',
    tag: 'Model C',
    name: 'Compact Container Unit',
    desc: 'Light panel walls with dark framing and full-height glass doors. Engineered for rapid worldwide container shipping.',
    details: [
      { label: 'Walls', value: 'Light insulated panels' },
      { label: 'Framing', value: 'Dark steel frame' },
      { label: 'Doors', value: 'Full-height glass sliding doors' },
      { label: 'Transport', value: 'Standard shipping container' },
      { label: 'Deployment', value: 'Crane-lift ready' },
      { label: 'Shipping', value: 'Worldwide container shipping' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Compact open layout', 'Kitchenette fittings', 'Sleeping area', 'Shower & toilet', 'Electrical & AC ready'],
    highlight: 'Ideal for rapid deployment anywhere in the world.',
  },
  {
    id: 4,
    image: '/images/house-5.jpeg',
    tag: 'Model A+',
    name: 'Extended Cabin',
    desc: 'Expanded version of the classic pitched-roof cabin with an additional living zone and premium exterior finish.',
    details: [
      { label: 'Base', value: 'Extended Model A footprint' },
      { label: 'Extra Space', value: 'Second living zone' },
      { label: 'Finish', value: 'Premium exterior cladding' },
      { label: 'Roof', value: 'Pitched gable roof' },
      { label: 'Doors', value: 'Double glass entrance + side door' },
      { label: 'Shipping', value: 'Flatbed truck + crane-lift' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Extended living area', 'Full kitchen', 'Two sleeping zones', 'Bathroom with premium fittings', 'Enhanced insulation'],
    highlight: 'Perfect for small families needing extra space.',
  },
  {
    id: 5,
    image: '/images/house-6.jpeg',
    tag: 'Model B+',
    name: 'Luxury Wood Modular',
    desc: 'Premium wood-clad modular unit with upgraded interior fittings, expanded floor plan, and high-end finishing.',
    details: [
      { label: 'Exterior', value: 'Premium hardwood siding' },
      { label: 'Floor Plan', value: 'Expanded layout' },
      { label: 'Interior', value: 'Luxury fittings & fixtures' },
      { label: 'Kitchen', value: 'Full cabinetry + countertop' },
      { label: 'Bathroom', value: 'Premium vanity & glass shower' },
      { label: 'Shipping', value: 'Flatbed truck + crane-lift' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Premium open-plan living', 'Full luxury kitchen', 'Master bedroom suite', 'Luxury bathroom', 'Air conditioning system'],
    highlight: 'Our highest-spec residential unit.',
  },
  {
    id: 6,
    image: '/images/house-1.jpeg',
    tag: 'Showcase',
    name: 'Factory Showcase Unit',
    desc: 'A direct demonstration of Anteng build quality — fully fitted and ready for inspection at our factory.',
    details: [
      { label: 'Purpose', value: 'Factory display & demo unit' },
      { label: 'Condition', value: 'Brand new, fully fitted' },
      { label: 'Viewable', value: 'Open factory visit anytime' },
      { label: 'Customisable', value: 'Yes — all options available' },
      { label: 'Lead Time', value: 'Discuss at factory visit' },
      { label: 'Shipping', value: 'Worldwide available' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Full furnished interior', 'All standard fittings', 'Live demonstration', 'Custom option consultation', 'Factory tour included'],
    highlight: 'See exactly what you\'re buying before you order.',
  },
]

const marqueeItems = [
  'Factory Direct', 'No Middlemen', 'From $5,000',
  'Worldwide Shipping', 'Crane-Lift Ready', 'Open Factory Visits',
  'Factory Direct', 'No Middlemen', 'From $5,000',
  'Worldwide Shipping', 'Crane-Lift Ready', 'Open Factory Visits',
]

/* ─── MODAL ─────────────────────────────────────────────── */
function Modal({ house, onClose }: { house: typeof houses[0]; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handler)
    }
  }, [onClose])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="modal-image-wrap">
          <img src={house.image} alt={house.name} className="modal-image" />
          <span className="modal-tag">{house.tag}</span>
        </div>
        <div className="modal-body">
          <h2 className="modal-title">{house.name}</h2>
          <p className="modal-desc">{house.desc}</p>
          <p className="modal-highlight">✦ {house.highlight}</p>

          <div className="modal-sections">
            <div>
              <h4 className="modal-section-heading">Specifications</h4>
              <div className="modal-specs">
                {house.details.map((d, i) => (
                  <div key={i} className="spec-row">
                    <span className="spec-label">{d.label}</span>
                    <span className={`spec-value${d.label === 'Availability' ? ' available-text' : ''}`}>{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="modal-section-heading">What's Included</h4>
              <ul className="modal-includes">
                {house.includes.map((item, i) => (
                  <li key={i}><span className="include-tick">✓</span>{item}</li>
                ))}
              </ul>
              <div className="modal-availability">
                <span className="avail-dot" />
                Available — Contact us for shipping quote
              </div>
              <button className="modal-cta">Request a Quote →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── APP ────────────────────────────────────────────────── */
export default function App() {
  const [activeHouse, setActiveHouse] = useState<typeof houses[0] | null>(null)
  const [menuOpen, setMenuOpen]       = useState(false)
  const [heroIdx, setHeroIdx]         = useState(0)
  const [prevIdx, setPrevIdx]         = useState<number | null>(null)
  const heroTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const closeModal = useCallback(() => setActiveHouse(null), [])

  // Auto-advance hero slides
  useEffect(() => {
    heroTimer.current = setTimeout(() => {
      setPrevIdx(heroIdx)
      setHeroIdx(i => (i + 1) % HERO_IMAGES.length)
    }, 4500)
    return () => { if (heroTimer.current) clearTimeout(heroTimer.current) }
  }, [heroIdx])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale')
      .forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const particles = Array.from({ length: 16 }, (_, i) => ({
    id: i,
    left: `${(i * 6.5) % 100}%`,
    size: `${2 + (i % 3)}px`,
    duration: `${10 + (i * 1.3)}s`,
    delay: `${(i * 0.9)}s`,
  }))

  return (
    <>
      {activeHouse && <Modal house={activeHouse} onClose={closeModal} />}

      {/* WHATSAPP FLOAT */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.498-5.19-1.37l-.372-.214-3.857.949.967-3.741-.234-.386A9.943 9.943 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
      </a>
      <div className="particles" aria-hidden="true">
        {particles.map(p => (
          <div key={p.id} className="particle" style={{ left: p.left, bottom: '-10px', width: p.size, height: p.size, animationDuration: p.duration, animationDelay: p.delay }} />
        ))}
      </div>

      {/* NAV */}
      <nav>
        <div className="nav-brand">
          <img src="/logo.jpeg" alt="TinyHouse Constructions logo" className="nav-logo-img" />
          <div className="nav-brand-text">
            <span className="nav-brand-name">TINYHOUSE</span>
            <span className="nav-brand-sub">CONSTRUCTIONS</span>
          </div>
        </div>
        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          {['About', 'Homes', 'Interiors', 'Process', 'Contact'].map(l => (
            <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{l}</a></li>
          ))}
        </ul>
        <button className="nav-cta desktop-only">Get a Quote</button>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="nav-wa desktop-only" aria-label="WhatsApp">
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.498-5.19-1.37l-.372-.214-3.857.949.967-3.741-.234-.386A9.943 9.943 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
          </svg>
          {PHONE}
        </a>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span className={menuOpen ? 'bar open' : 'bar'} />
          <span className={menuOpen ? 'bar open' : 'bar'} />
          <span className={menuOpen ? 'bar open' : 'bar'} />
        </button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        {/* SLIDESHOW — each image pans slowly like a camera tour */}
        <div className="hero-slides">
          {HERO_IMAGES.map((src, i) => (
            <div
              key={src}
              className={`hero-slide${i === heroIdx ? ' active' : ''}${i === prevIdx ? ' leaving' : ''}`}
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Factory-Direct · No Middlemen · Worldwide Shipping
          </div>
          <h1 className="hero-title">
            Your Dream Home,<br />
            <span className="gold-text">Built to Last</span>
          </h1>
          <p className="hero-sub">
            TinyHouse Constructions delivers premium modular & prefabricated homes
            directly from our factory. Starting from $5,000 — no agents, no markups, pure craftsmanship.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => document.getElementById('homes')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Our Homes
            </button>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-wa">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.498-5.19-1.37l-.372-.214-3.857.949.967-3.741-.234-.386A9.943 9.943 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
          {/* Slide dots */}
          <div className="hero-dots">
            {HERO_IMAGES.map((_, i) => (
              <button
                key={i}
                className={`hero-dot${i === heroIdx ? ' active' : ''}`}
                onClick={() => { setPrevIdx(heroIdx); setHeroIdx(i) }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line" />
          SCROLL
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-inner">
          {marqueeItems.map((item, i) => (
            <div key={i} className="marquee-item">{item}<span className="marquee-dot" /></div>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section className="stats-section section-pad" id="about">
        <div className="container">
          <div className="stats-grid">
            {[
              { number: '500+', label: 'Homes Delivered' },
              { number: '30+', label: 'Countries Served' },
              { number: '$5K', label: 'Starting Price' },
              { number: '100%', label: 'Factory Direct' },
            ].map((s, i) => (
              <div key={i} className="stat-card reveal-scale" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section-pad">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrap reveal-left">
              <img src="/images/house-2.jpeg" alt="TinyHouse home exterior" />
              <div className="about-accent" />
            </div>
            <div className="reveal-right">
              <div className="section-label">Our Story</div>
              <h2 className="section-title">Built Different.<br /><span className="gold-text">Priced Fairly.</span></h2>
              <p className="section-desc">
                TinyHouse Constructions manufactures modular and prefabricated homes directly in our
                own factory. We cut out every middleman so you get premium quality at a price that
                makes sense. Our doors are open — come visit us before you buy.
              </p>
              <div className="about-features">
                {[
                  { icon: '🏭', title: 'Direct Factory Sales', desc: 'Zero markup. What you see is what the factory charges.' },
                  { icon: '🚢', title: 'Worldwide Shipping', desc: 'Crane-lifted onto flatbeds and shipped globally with ease.' },
                  { icon: '🔑', title: 'Move-In Ready', desc: 'Fully fitted interiors — bed, kitchen, bathroom all included.' },
                  { icon: '🌍', title: 'Open Factory Visits', desc: 'Tour our production floor before placing your order.' },
                ].map((f, i) => (
                  <div key={i} className="feature-item">
                    <div className="feature-icon">{f.icon}</div>
                    <div className="feature-text"><h4>{f.title}</h4><p>{f.desc}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOUSES */}
      <section className="houses-section section-pad" id="homes">
        <div className="container">
          <div className="houses-header">
            <div>
              <div className="section-label">Our Models</div>
              <h2 className="section-title">Choose Your<br /><span className="gold-text">Perfect Home</span></h2>
            </div>
            <p className="houses-subtext">Tap any home to see full details.</p>
          </div>
          <div className="houses-grid">
            {houses.map((house, i) => (
              <div
                key={house.id}
                className="house-card"
                style={{ animationDelay: `${i * 0.1}s` }}
                onClick={() => setActiveHouse(house)}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${house.name}`}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setActiveHouse(house) }}
              >
                <img className="house-image" src={house.image} alt={house.name} loading="lazy" />
                <div className="house-overlay" />
                <div className="house-info">
                  <span className="house-tag">{house.tag}</span>
                  <h3 className="house-name">{house.name}</h3>
                  <p className="house-desc">{house.desc}</p>
                  <div className="house-footer">
                    <div className="available-badge">
                      <span className="available-dot" />
                      Available
                    </div>
                    <div className="house-arrow">↗</div>
                  </div>
                </div>
                <div className="house-tap-hint">Tap to view details</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERIORS */}
      <section className="section-pad" id="interiors">
        <div className="container">
          <div className="interiors-header">
            <div className="reveal-left">
              <div className="section-label">Interiors</div>
              <h2 className="section-title">Every Space<br /><span className="gold-text">Thoughtfully Designed</span></h2>
            </div>
            <p className="section-desc reveal-right">
              From open-plan living areas with full kitchen cabinetry to fully furnished
              bedrooms with AC, desk, and hanging racks — every unit is move-in ready.
            </p>
          </div>
          <div className="interiors-grid reveal-scale">
            {[
              { img: '/images/house-1.jpeg', label: 'Living & Kitchenette' },
              { img: '/images/house-2.jpeg', label: 'Master Bedroom' },
              { img: '/images/house-3.jpeg', label: 'Bathroom & Fittings' },
            ].map((item, i) => (
              <div key={i} className="interior-card">
                <img className="interior-img" src={item.img} alt={item.label} loading="lazy" />
                <div className="interior-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process-section section-pad" id="process">
        <div className="container">
          <div className="process-header">
            <div className="section-label" style={{ justifyContent: 'center' }}>How It Works</div>
            <h2 className="section-title">Three Steps to<br /><span className="gold-text">Your New Home</span></h2>
          </div>
          <div className="process-steps">
            {[
              { n: '01', icon: '🏠', title: 'Select Your Unit', desc: 'Choose between the pitched-roof cabin, wood-clad modular, or compact container-style unit. All models are fully customisable.' },
              { n: '02', icon: '🛋️', title: 'Confirm Fittings', desc: 'Specify your interior furnishings, electrical & AC fittings, finish options, and any custom package add-ons.' },
              { n: '03', icon: '🚚', title: 'Ship or Visit', desc: 'Provide your destination for a worldwide shipping quote — or schedule an in-person factory visit to see your home being built.' },
            ].map((step, i) => (
              <div key={i} className="process-step reveal" style={{ transitionDelay: `${i * 0.15}s` }}>
                <span className="step-number">{step.n}</span>
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial-section section-pad">
        <div className="container">
          <div className="testimonial-card reveal-scale">
            <p className="testimonial-text">
              "We ordered our TinyHouse home from across the world. It arrived on a
              flatbed, was lifted into place by crane, and we moved in within days.
              The quality is extraordinary for the price — nothing like it on the market."
            </p>
            <div className="testimonial-author">— First-time buyer, international order</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="contact">
        <div className="container">
          <h2 className="cta-title reveal">Ready to Build?<br />Let's Talk.</h2>
          <p className="cta-sub reveal">
            Get a direct factory quote today. No agents. No surprises.
            Just your dream home at the right price.
          </p>
          <div className="cta-actions reveal">
            <button className="btn-dark">Request a Quote</button>
            <button className="btn-outline-dark">Schedule Factory Visit</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <img src="/logo.jpeg" alt="TinyHouse logo" className="footer-logo-img" />
                <div>
                  <span className="footer-logo">TINYHOUSE</span>
                  <span className="footer-logo-sub">CONSTRUCTIONS</span>
                </div>
              </div>
              <p className="footer-tagline">
                Modular & prefabricated homes manufactured and sold directly from
                our factory. Quality you can see. Prices you can trust.
              </p>
            </div>
            <div className="footer-col">
              <h5>Homes</h5>
              <ul>
                {['Pitched-Roof Cabin', 'Wood-Clad Modular', 'Compact Container', 'Extended Models'].map(l => (
                  <li key={l}><a href="#homes">{l}</a></li>
                ))}
              </ul>
            </div>
            <div className="footer-col">
              <h5>Company</h5>
              <ul>
                {[['About Us', '#about'], ['How It Works', '#process'], ['Interiors', '#interiors'], ['Factory Visit', '#contact']].map(([l, h]) => (
                  <li key={l}><a href={h}>{l}</a></li>
                ))}
              </ul>
            </div>
            <div className="footer-col">
              <h5>Contact</h5>
              <ul>
                {['Get a Quote', 'Shipping Info', 'Custom Orders', 'Partner With Us'].map(l => (
                  <li key={l}><a href="#contact">{l}</a></li>
                ))}
              </ul>
              <div className="footer-contact-block">
                <a href={`tel:${PHONE}`} className="footer-phone">📞 {PHONE}</a>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="footer-whatsapp">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.498-5.19-1.37l-.372-.214-3.857.949.967-3.741-.234-.386A9.943 9.943 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span className="footer-copy">© 2026 TinyHouse Constructions. All rights reserved.</span>
            <div className="footer-socials">
              {['f', 'in', 'tw', 'yt'].map((s, i) => (
                <div key={i} className="social-btn">{s}</div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
