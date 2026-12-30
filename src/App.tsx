import { useEffect, useState, useCallback, useRef } from 'react'
import './index.css'

const WA_URL       = 'https://wa.me/15095784628?s=t'
const PHONE        = '+1 (509) 578-4628'
const EMAIL        = 'tinyhousefactory3@gmail.com'
const TELEGRAM_URL = 'https://t.me/tinyhousefactory'

const HERO_IMAGES = [
  '/images/real-9.jpg',
  '/images/real-1.jpeg',
  '/images/real-10.jpeg',
  '/images/real-6.jpeg',
  '/images/real-7.jpeg',
  '/images/real-3.jpeg',
]

/* ─── CATALOG DATA ───────────────────────────────────── */
const houses = [
  {
    id: 1,
    image: '/images/real-1.jpeg',
    gallery: ['/images/real-1.jpeg', '/images/real-10.jpeg'],
    tag: 'Under Construction',
    name: 'Classic Gable Frame',
    desc: 'Timber-framed pitched cabin under construction. Full gable roof, wide-span floor plan, open-air framing ready for cladding.',
    details: [
      { label: 'Roof Type', value: 'Gable / Pitched' },
      { label: 'Frame',     value: 'Heavy timber' },
      { label: 'Stage',     value: 'Frame complete' },
      { label: 'Shipping',  value: 'Flatbed truck' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Full timber frame', 'Pitched gable roof', 'Concrete foundation', 'Custom cladding options', 'Electrical & plumbing rough-in'],
    highlight: 'Solid timber build with premium roof truss system.',
  },
  {
    id: 2,
    image: '/images/real-6.jpeg',
    gallery: ['/images/real-6.jpeg', '/images/real-7.jpeg'],
    tag: 'Model D',
    name: 'Modern Black Barn',
    desc: 'Striking dark-clad modular barn with floor-to-ceiling glass panels and standing-seam metal roof.',
    details: [
      { label: 'Exterior',    value: 'Dark vertical cladding' },
      { label: 'Windows',     value: 'Full-height glass panels' },
      { label: 'Roof',        value: 'Standing-seam metal' },
      { label: 'Shipping',    value: 'Crane-lift ready' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Dark vertical cladding', 'Floor-to-ceiling glass', 'Metal roof', 'Open-plan interior', 'AC & electrical ready'],
    highlight: 'Bold modern aesthetic — perfect for off-grid living.',
  },
  {
    id: 3,
    image: '/images/real-9.jpg',
    gallery: ['/images/real-9.jpg'],
    tag: 'Mobile Unit',
    name: 'Portable Barn Home',
    desc: 'Full-size barn-style home on a Trail Maxx trailer. Move it anywhere. Warm wood exterior with corrugated metal roof.',
    details: [
      { label: 'Exterior',    value: 'Natural wood siding' },
      { label: 'Roof',        value: 'Corrugated metal' },
      { label: 'Mobility',    value: 'Trail Maxx gooseneck trailer' },
      { label: 'Shipping',    value: 'Self-haul or transport' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Barn-style exterior', 'Metal roof', 'Full interior space', 'Trailer included', 'Utility hookup ready'],
    highlight: 'Take your home anywhere in the country.',
  },
  {
    id: 4,
    image: '/images/real-4.jpeg',
    gallery: ['/images/real-4.jpeg', '/images/real-5.jpeg'],
    tag: 'Living Space',
    name: 'Premium Lounge & Storage',
    desc: 'U-shaped built-in sofa with under-seat drawer storage and hardwood panel accents. Smart use of every inch.',
    details: [
      { label: 'Seating',     value: 'U-shaped built-in sofa' },
      { label: 'Storage',     value: 'Under-seat drawers' },
      { label: 'Flooring',    value: 'Light vinyl plank' },
      { label: 'Finish',      value: 'Hardwood panel accents' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Built-in U-sofa', 'Pull-out storage drawers', 'Vinyl plank flooring', 'Hardwood side panels', 'Custom cushion options'],
    highlight: 'Maximum comfort in a compact footprint.',
  },
  {
    id: 5,
    image: '/images/real-2.jpeg',
    gallery: ['/images/real-2.jpeg', '/images/real-3.jpeg', '/images/real-8.jpeg'],
    tag: 'Interior — Kitchen',
    name: 'Walnut Kitchen & Loft',
    desc: 'Open-plan kitchen with solid walnut cabinetry, loft bedroom above, staircase with built-in storage, and barn-door sliding panels.',
    details: [
      { label: 'Cabinetry',   value: 'Solid walnut' },
      { label: 'Countertop',  value: 'Concrete / steel' },
      { label: 'Loft',        value: 'Full sleeping loft' },
      { label: 'Stairs',      value: 'Built-in storage staircase' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Walnut kitchen cabinets', 'Loft bedroom', 'Storage staircase', 'Barn door', 'Sink & plumbing fittings'],
    highlight: 'Warm natural wood finish throughout.',
  },
  {
    id: 6,
    image: '/images/real-7.jpeg',
    gallery: ['/images/real-7.jpeg', '/images/real-8.jpeg'],
    tag: 'Interior — Stairs',
    name: 'Live-Edge Loft Staircase',
    desc: 'Floating live-edge timber stair steps with open-riser design and cable rail. Dual-tone wood loft floor with tropical plants.',
    details: [
      { label: 'Steps',       value: 'Live-edge hardwood' },
      { label: 'Design',      value: 'Open-riser floating' },
      { label: 'Railing',     value: 'Cable & timber' },
      { label: 'Loft Floor',  value: 'Dual-tone hardwood' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Live-edge stair treads', 'Cable rail system', 'Loft hardwood flooring', 'Under-stair storage', 'Custom sizing available'],
    highlight: 'A centrepiece staircase that doubles as storage.',
  },
  {
    id: 7,
    image: '/images/real-5.jpeg',
    gallery: ['/images/real-5.jpeg'],
    tag: 'Interior — Bathroom',
    name: 'Modern Shiplap Bathroom',
    desc: 'Clean white shiplap walls, waterproof vinyl floor, full-height ceramic toilet, and skylight shelf. Minimal and bright.',
    details: [
      { label: 'Walls',       value: 'White shiplap' },
      { label: 'Floor',       value: 'Waterproof vinyl plank' },
      { label: 'Toilet',      value: 'Full-ceramic one-piece' },
      { label: 'Lighting',    value: 'Skylight panel' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Shiplap wall panels', 'Vinyl plank flooring', 'Ceramic toilet', 'Live-edge shelf', 'Towel bar fittings'],
    highlight: 'Bright, clean and low-maintenance.',
  },
  {
    id: 8,
    image: '/images/real-10.jpeg',
    gallery: ['/images/real-10.jpeg', '/images/real-9.jpg'],
    tag: 'Model E',
    name: 'Dark Luxury Modular',
    desc: 'Premium black corrugated-steel exterior with warm timber entrance deck, full-height glass sliding doors and rooftop lighting.',
    details: [
      { label: 'Exterior',    value: 'Black corrugated steel' },
      { label: 'Entrance',    value: 'Timber deck + glass sliders' },
      { label: 'Lighting',    value: 'Recessed rooftop LED' },
      { label: 'Mobility',    value: 'Trailer-mounted on wheels' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Black steel cladding', 'Timber entrance deck', 'Full-height glass door', 'LED lighting', 'Trailer with axles'],
    highlight: 'The most striking mobile home in our lineup.',
  },
  {
    id: 9,
    image: '/images/real-8.jpeg',
    gallery: ['/images/real-8.jpeg', '/images/real-2.jpeg'],
    tag: 'Build In Progress',
    name: 'Black Barn — Under Build',
    desc: 'Large modern black barn nearing completion — standing-seam roof, full-width glass front, and exterior deck framing done.',
    details: [
      { label: 'Exterior',    value: 'Black vertical board' },
      { label: 'Roof',        value: 'Standing-seam pitched' },
      { label: 'Front',       value: 'Floor-to-ceiling glass' },
      { label: 'Stage',       value: 'Exterior complete' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['Black board cladding', 'Metal roof', 'Large glass windows', 'Poured foundation', 'Interior fit-out ready'],
    highlight: 'Ready for interior finish — fast turnaround.',
  },
  {
    id: 10,
    image: '/images/real-3.jpeg',
    gallery: ['/images/real-3.jpeg'],
    tag: 'Floor Plan',
    name: 'Luxury Container Home',
    desc: 'Multi-room container home with open great room, two bedrooms, full kitchen, and wraparound deck. Night-lit exterior.',
    details: [
      { label: 'Bedrooms',    value: '2 full bedrooms' },
      { label: 'Living',      value: 'Open great room' },
      { label: 'Kitchen',     value: 'Full kitchen & dining' },
      { label: 'Deck',        value: 'Wraparound with fire pit' },
      { label: 'Availability', value: 'Available now' },
    ],
    includes: ['2 bedrooms', 'Open living room', 'Full kitchen', 'Wraparound deck', 'Fire pit area'],
    highlight: 'Our largest and most complete floor plan.',
  },
]

const marqueeItems = [
  'Factory Direct', 'No Middlemen', 'From $5,000',
  'Worldwide Shipping', 'Crane-Lift Ready', 'Open Factory Visits',
  'Factory Direct', 'No Middlemen', 'From $5,000',
  'Worldwide Shipping', 'Crane-Lift Ready', 'Open Factory Visits',
]

/* ─── MODAL ──────────────────────────────────────────── */
function Modal({ house, onClose }: { house: typeof houses[0]; onClose: () => void }) {
  const [imgIdx, setImgIdx] = useState(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', h) }
  }, [onClose])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="modal-image-wrap">
          <img src={house.gallery[imgIdx]} alt={house.name} className="modal-image" />
          <span className="modal-tag">{house.tag}</span>
          {house.gallery.length > 1 && (
            <div className="modal-thumbs">
              {house.gallery.map((src, i) => (
                <img key={i} src={src} alt="" className={`modal-thumb${i === imgIdx ? ' active' : ''}`} onClick={() => setImgIdx(i)} />
              ))}
            </div>
          )}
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
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="modal-cta">
                Request a Quote →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── CONTACT FORM ───────────────────────────────────── */
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    const sub = encodeURIComponent(form.subject || 'TinyHouse Enquiry')
    window.location.href = `mailto:${EMAIL}?subject=${sub}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <div className="form-group">
          <label>Your Name</label>
          <input name="name" type="text" placeholder="John Smith" value={form.name} onChange={handle} required />
        </div>
        <div className="form-group">
          <label>Your Email</label>
          <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle} required />
        </div>
      </div>
      <div className="form-group">
        <label>Subject</label>
        <select name="subject" value={form.subject} onChange={handle}>
          <option value="">Select a subject</option>
          <option>Request a Quote</option>
          <option>Schedule Factory Visit</option>
          <option>Shipping Information</option>
          <option>Custom Order</option>
          <option>General Enquiry</option>
        </select>
      </div>
      <div className="form-group">
        <label>Message</label>
        <textarea name="message" rows={5} placeholder="Tell us about the home you want..." value={form.message} onChange={handle} required />
      </div>
      <button type="submit" className="form-submit">
        {sent ? '✓ Opening your email app...' : 'Send Message →'}
      </button>
      <p className="form-note">We reply within 24 hours.</p>
    </form>
  )
}

/* ─── APP ────────────────────────────────────────────── */
export default function App() {
  const [activeHouse, setActiveHouse] = useState<typeof houses[0] | null>(null)
  const [menuOpen, setMenuOpen]       = useState(false)
  const [heroIdx, setHeroIdx]         = useState(0)
  const [prevIdx, setPrevIdx]         = useState<number | null>(null)
  const heroTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const closeModal = useCallback(() => setActiveHouse(null), [])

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
    id: i, left: `${(i * 6.5) % 100}%`,
    size: `${2 + (i % 3)}px`, duration: `${10 + i * 1.3}s`, delay: `${i * 0.9}s`,
  }))

  return (
    <>
      {activeHouse && <Modal house={activeHouse} onClose={closeModal} />}

      {/* WHATSAPP FLOAT */}
      <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.498-5.19-1.37l-.372-.214-3.857.949.967-3.741-.234-.386A9.943 9.943 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
      </a>

      {/* PARTICLES */}
      <div className="particles" aria-hidden="true">
        {particles.map(p => (
          <div key={p.id} className="particle" style={{ left: p.left, bottom: '-10px', width: p.size, height: p.size, animationDuration: p.duration, animationDelay: p.delay }} />
        ))}
      </div>

      {/* NAV */}
      <nav>
        <div className="nav-brand">
          <img src="/logo.jpeg" alt="TinyHouse logo" className="nav-logo-img" />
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
        <div className="nav-actions desktop-only">
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="nav-wa" aria-label="WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.498-5.19-1.37l-.372-.214-3.857.949.967-3.741-.234-.386A9.943 9.943 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
            {PHONE}
          </a>
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span className={menuOpen ? 'bar open' : 'bar'} />
          <span className={menuOpen ? 'bar open' : 'bar'} />
          <span className={menuOpen ? 'bar open' : 'bar'} />
        </button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-slides">
          {HERO_IMAGES.map((src, i) => (
            <div key={src} className={`hero-slide${i === heroIdx ? ' active' : ''}${i === prevIdx ? ' leaving' : ''}`} style={{ backgroundImage: `url(${src})` }} />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge"><span className="hero-badge-dot" />Factory-Direct · No Middlemen · Worldwide Shipping</div>
          <h1 className="hero-title">Your Dream Home,<br /><span className="gold-text">Built to Last</span></h1>
          <p className="hero-sub">TinyHouse Constructions delivers premium modular & prefabricated homes directly from our factory. Starting from $5,000 — no agents, no markups, pure craftsmanship.</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => document.getElementById('homes')?.scrollIntoView({ behavior: 'smooth' })}>Explore Our Homes</button>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-wa">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.498-5.19-1.37l-.372-.214-3.857.949.967-3.741-.234-.386A9.943 9.943 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
              Chat on WhatsApp
            </a>
          </div>
          <div className="hero-dots">
            {HERO_IMAGES.map((_, i) => (
              <button key={i} className={`hero-dot${i === heroIdx ? ' active' : ''}`} onClick={() => { setPrevIdx(heroIdx); setHeroIdx(i) }} aria-label={`Slide ${i + 1}`} />
            ))}
          </div>
        </div>
        <div className="hero-scroll"><div className="scroll-line" />SCROLL</div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-inner">
          {marqueeItems.map((item, i) => <div key={i} className="marquee-item">{item}<span className="marquee-dot" /></div>)}
        </div>
      </div>

      {/* STATS */}
      <section className="stats-section section-pad" id="about">
        <div className="container">
          <div className="stats-grid">
            {[{ number: '500+', label: 'Homes Delivered' }, { number: '30+', label: 'Countries Served' }, { number: '$5K', label: 'Starting Price' }, { number: '100%', label: 'Factory Direct' }].map((s, i) => (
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
              <img src="/images/real-10.jpeg" alt="TinyHouse home" />
              <div className="about-accent" />
            </div>
            <div className="reveal-right">
              <div className="section-label">Our Story</div>
              <h2 className="section-title">Built Different.<br /><span className="gold-text">Priced Fairly.</span></h2>
              <p className="section-desc">TinyHouse Constructions manufactures modular and prefabricated homes directly in our own factory. We cut out every middleman so you get premium quality at a price that makes sense.</p>
              <div className="about-features">
                {[
                  { icon: '🏭', title: 'Direct Factory Sales', desc: 'Zero markup. What you see is what the factory charges.' },
                  { icon: '🚢', title: 'Worldwide Shipping',   desc: 'Crane-lifted onto flatbeds and shipped globally with ease.' },
                  { icon: '🔑', title: 'Move-In Ready',        desc: 'Fully fitted interiors — bed, kitchen, bathroom all included.' },
                  { icon: '🌍', title: 'Open Factory Visits',  desc: 'Tour our production floor before placing your order.' },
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

      {/* HOUSES — full 10-item catalog */}
      <section className="houses-section section-pad" id="homes">
        <div className="container">
          <div className="houses-header">
            <div>
              <div className="section-label">Our Catalog</div>
              <h2 className="section-title">Browse Our<br /><span className="gold-text">Homes & Interiors</span></h2>
            </div>
            <p className="houses-subtext">Tap any card to see full details.</p>
          </div>
          <div className="houses-grid">
            {houses.map((house, i) => (
              <div key={house.id} className="house-card" style={{ animationDelay: `${i * 0.08}s` }}
                onClick={() => setActiveHouse(house)} role="button" tabIndex={0} aria-label={`View ${house.name}`}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setActiveHouse(house) }}>
                <img className="house-image" src={house.image} alt={house.name} loading="lazy" />
                <div className="house-overlay" />
                <div className="house-info">
                  <span className="house-tag">{house.tag}</span>
                  <h3 className="house-name">{house.name}</h3>
                  <p className="house-desc">{house.desc}</p>
                  <div className="house-footer">
                    <div className="available-badge"><span className="available-dot" />Available</div>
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
            <p className="section-desc reveal-right">From walnut kitchens to live-edge staircases and bright shiplap bathrooms — every unit is move-in ready.</p>
          </div>
          <div className="interiors-grid reveal-scale">
            {[
              { img: '/images/real-2.jpeg', label: 'Kitchen & Loft' },
              { img: '/images/real-4.jpeg', label: 'Living & Storage' },
              { img: '/images/real-5.jpeg', label: 'Bathroom' },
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
              { n: '01', icon: '🏠', title: 'Select Your Unit',  desc: 'Browse our catalog of modular homes, mobile units, and custom builds. All models are fully customisable.' },
              { n: '02', icon: '🛋️', title: 'Confirm Fittings', desc: 'Specify interior furnishings, electrical & AC fittings, finish options, and any custom add-ons.' },
              { n: '03', icon: '🚚', title: 'Ship or Visit',     desc: 'Get a worldwide shipping quote or schedule a factory visit to watch your home being built.' },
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

      {/* CONTACT */}
      <section className="contact-section section-pad" id="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="reveal-left">
              <div className="section-label">Get In Touch</div>
              <h2 className="section-title">Let's Build<br /><span className="gold-text">Your Dream Home</span></h2>
              <p className="section-desc" style={{ marginBottom: '36px' }}>Fill in the form and we'll open your email app with everything pre-filled. We reply within 24 hours.</p>

              <div className="contact-links">
                <a href={`mailto:${EMAIL}`} className="contact-link-item">
                  <div className="contact-link-icon">✉</div>
                  <div><div className="contact-link-label">Email</div><div className="contact-link-value">{EMAIL}</div></div>
                </a>
                <a href={`tel:${PHONE}`} className="contact-link-item">
                  <div className="contact-link-icon">📞</div>
                  <div><div className="contact-link-label">Phone / WhatsApp</div><div className="contact-link-value">{PHONE}</div></div>
                </a>
                <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="contact-link-item">
                  <div className="contact-link-icon tg-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                  </div>
                  <div><div className="contact-link-label">Telegram</div><div className="contact-link-value">t.me/tinyhousefactory</div></div>
                </a>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="contact-link-item">
                  <div className="contact-link-icon wa-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.498-5.19-1.37l-.372-.214-3.857.949.967-3.741-.234-.386A9.943 9.943 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                  </div>
                  <div><div className="contact-link-label">WhatsApp</div><div className="contact-link-value">{PHONE}</div></div>
                </a>
              </div>
            </div>
            <div className="reveal-right">
              <div className="contact-form-wrap">
                <h3 className="form-title">Send Us a Message</h3>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial-section section-pad">
        <div className="container">
          <div className="testimonial-card reveal-scale">
            <p className="testimonial-text">"We ordered our TinyHouse home from across the world. It arrived on a flatbed, was lifted into place by crane, and we moved in within days. The quality is extraordinary for the price — nothing like it on the market."</p>
            <div className="testimonial-author">— First-time buyer, international order</div>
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
              <p className="footer-tagline">Modular & prefabricated homes manufactured and sold directly from our factory. Quality you can see. Prices you can trust.</p>
            </div>
            <div className="footer-col">
              <h5>Homes</h5>
              <ul>
                {['Classic Gable Frame', 'Modern Black Barn', 'Portable Barn Home', 'Luxury Container Home'].map(l => <li key={l}><a href="#homes">{l}</a></li>)}
              </ul>
            </div>
            <div className="footer-col">
              <h5>Company</h5>
              <ul>
                {[['About Us','#about'],['How It Works','#process'],['Interiors','#interiors'],['Factory Visit','#contact']].map(([l,h]) => <li key={l}><a href={h}>{l}</a></li>)}
              </ul>
            </div>
            <div className="footer-col">
              <h5>Contact</h5>
              <ul>
                <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                <li><a href={`tel:${PHONE}`}>{PHONE}</a></li>
                <li><a href={WA_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                <li><a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">Telegram</a></li>
              </ul>
              <div className="footer-contact-block">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="footer-whatsapp">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.498-5.19-1.37l-.372-.214-3.857.949.967-3.741-.234-.386A9.943 9.943 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span className="footer-copy">© 2026 TinyHouse Constructions. All rights reserved.</span>
            <div className="footer-socials">
              <a href={`mailto:${EMAIL}`} className="social-btn" title="Email">✉</a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="social-btn" title="WhatsApp">W</a>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="social-btn" title="Telegram">TG</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
