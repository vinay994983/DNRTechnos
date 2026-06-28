import { useMemo, useState } from 'react'
import './App.css'

import gasFillingImg from './assets/Images/wash1.jpg'
import waterFillingImg from './assets/Images/sensor.jpeg'
import refrigeratorRepairImg from './assets/Images/wash4.jpg'
import heatingImg from './assets/Images/wash3.jpg'

import wash17 from './assets/Images/wash17.jpeg'



function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function App() {
  const phoneNumber = '+91 9989683276'

  const services = useMemo(
    () => [
      {
        title: 'Washing Machine Not Starting',
        desc: 'Power issues, fuse/board checks, motor diagnostics and safe repairs.',
        imgSrc: wash17,
      },
      {
        title: 'Water Filling / Drain Problems',
        desc: 'Inlet valve, pump, hose blockage , sensor troubleshooting and Drain Problems',
        imgSrc: waterFillingImg,
      },
      {
        title: 'Noise, Vibration & Leaks',
        desc: 'Bearings, coupling, balance adjustment, seal & hose replacement.',
        imgSrc: refrigeratorRepairImg,
      },
      {
        title: 'Heating & Temperature Issues',
        desc: 'Heater check, thermostat/sensor test and calibration.',
        imgSrc: heatingImg,
      },
    ],
    [],
  )


  const timeSlots = useMemo(
    () => ['10:00 AM - 12:00 PM', '12:00 PM - 2:00 PM', '2:00 PM - 4:00 PM', '4:00 PM - 6:00 PM'],
    [],
  )

  const [booking, setBooking] = useState({
    name: '',
    phone: '',
    area: '',
    issue: '',
    slot: timeSlots[1],
  })

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function onNav(id) {
    scrollToId(id)
  }

  function validate() {
    if (!booking.name.trim()) return 'Please enter your name.'
    if (!booking.phone.trim() || booking.phone.replace(/\D/g, '').length < 10) return 'Please enter a valid phone number.'
    if (!booking.area.trim()) return 'Please enter your area/locality.'
    if (!booking.issue.trim()) return 'Please describe the issue.'
    if (!booking.slot) return 'Please select a time slot.'
    return ''
  }

  function onSubmit(e) {
    e.preventDefault()
    const msg = validate()
    setError(msg)
    if (msg) return

    // client-side demo submit
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 6000)
    setBooking((b) => ({ ...b, issue: '' }))
  }

  return (
    <>
      <header className="topbar" aria-label="Washing machine repair site header">
        <div className="topbar__inner">
          <div className="brand">
            <span className="brand__title">Washing Machine Repair</span>
          </div>

          <nav className="topNav" aria-label="Primary navigation">
            <button className="topNav__link" type="button" onClick={() => onNav('home')}>
              Home
            </button>
            <button className="topNav__link" type="button" onClick={() => onNav('services')}>
              Services
            </button>
            <button className="topNav__link" type="button" onClick={() => onNav('about')}>
              About
            </button>
            <button className="topNav__link topNav__link--accent" type="button" onClick={() => onNav('book')}>
              Book appointment
            </button>
          </nav>

          <a className="phoneCta" href={`tel:${phoneNumber}`} aria-label={`Call washing machine repair at ${phoneNumber}`}>
            <svg className="phoneCta__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.24 1l-2.2 2.2Z"
              />
            </svg>
            <span className="phoneCta__label">Call Now:</span>
            <span className="phoneCta__number">{phoneNumber}</span>
          </a>
        </div>
      </header>

      <main>
        {/* Home */}
        <section id="home" className="section section--hero" aria-label="Home">
        <div className="container"> 
        </div>
          <div className="container">
            <div className="heroGrid">
              <div className="heroCopy">
                <h1>Fast, trusted washing machine repairs at your doorstep.</h1>
                <p className="lead">
                  Get quick diagnostics, genuine parts and clean workmanship. From not-starting issues to leaks, we fix it all.
                </p>

                <div className="heroActions">
                  <a className="btn btn--primary" href={`tel:${phoneNumber}`}>
                    Call for Help
                  </a>
                  <button className="btn btn--primary btn--block" type="button" onClick={() => onNav('book')}>
                    Book appointment
                  </button>
                 
                </div>

                <div className="badges" role="list">
                  <div className="badge" role="listitem">
                    <span className="badge__title">Same-day visits</span>
                    <span className="badge__desc">depending on availability</span>
                  </div>
                  <div className="badge" role="listitem">
                    <span className="badge__title">Warranty on repairs</span>
                    <span className="badge__desc">for parts & service</span>
                  </div>
                  <div className="badge" role="listitem">
                    <span className="badge__title">Clean & careful</span>
                    <span className="badge__desc">home-safe repairs</span>
                  </div>
                </div>
              </div>

              <div className="" aria-label="Quick issue checklist">
                <h2>Common issues we repair</h2>
                <ul className="checklist">
                  <li>Washing machine not starting</li>
                  <li>Water not filling / draining</li>
                  <li>Heating problems</li>
                  <li>Noise, vibration & leaks</li>
                </ul>

                <div className="divider" />

                <p className="panelNote">Prefer booking? Choose a slot below and we’ll confirm your visit.</p>

                <button className="btn btn--primary btn--block" type="button" onClick={() => onNav('book')}>
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section" aria-label="Services">
          <div className="container">
            <div className="sectionHead">
              <h2>Services</h2>
              <p className="sectionSub">Repair solutions for all major washing machine brands.</p>
            </div>

            <div className="cards">
              {services.map((s) => (
                <article key={s.title} className="">
                  <img className="card__img" src={s.imgSrc} alt={s.title} loading="lazy" />
                  <h3 className="card__title">{s.title}</h3>
                  <p className="card__desc">{s.desc}</p>
                
                  <a className="btn btn--primary btn--block" href={`tel:${phoneNumber}`}>
                    Ask technician {phoneNumber}
                  </a>
                </article>
              ))}

            </div>

            <div className="badges">
              <div className="badge">
                <div className="badge__title">100% genuine parts</div>
                <div className="badge__desc">No compromise</div>
              </div>
              <div className="badge">
                <div className="badge__title">Transparent diagnosis</div>
                <div className="badge__desc">Clear pricing</div>
              </div>
              <div className="badge">
                <div className="badge__title">Quick turnaround</div>
                <div className="badge__desc">Get back to wash</div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section section--alt" aria-label="About">
          <div className="container">
            <div className="aboutGrid">
              <div>
                <h2>About our repair service</h2>
                <p className="sectionSub">
                  We’re a local washing machine repair team focused on reliable service, respectful technicians and long-lasting repairs.
                </p>
                <ul className="bulletList">
                  <li>Experienced technicians</li>
                  <li>Warranty on repairs</li>
                  <li>Clean workspace and safe handling</li>
                  <li>Support for home & small apartments</li>
                </ul>
              </div>

              <div className="" aria-label="Service highlights">
                <div className="stat">
                  <div className="stat__value">24/7</div>
                  <div className="stat__label">Calls for booking</div>
                </div>
                <div className="stat">
                  <div className="stat__value">30+ yrs</div>
                  <div className="stat__label">Total experience</div>
                </div>
                <div className="stat">
                  <div className="stat__value">Fast</div>
                  <div className="stat__label">On-site diagnostics</div>
                </div>

                <div className="aboutActions">
                  <a className="btn btn--ghost btn--block" href={`tel:${phoneNumber}`}>
                    Call Now
                  </a>
                  <button className="btn btn--primary btn--block" type="button" onClick={() => onNav('book')}>
                    Book appointment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Booking */}
        <section id="book" className="section" aria-label="Book appointment">
          <div className="container">
            <div className="sectionHead">
              <h2>Book appointment</h2>
              <p className="sectionSub">Submit your details and choose a preferred time slot.</p>
            </div>

            <div className="bookGrid">
              <form className="formCard" onSubmit={onSubmit}>
                <div className="formRow">
                  <label className="field">
                    <span className="field__label">Full name</span>
                    <input
                      value={booking.name}
                      onChange={(e) => setBooking((b) => ({ ...b, name: e.target.value }))}
                      placeholder="Please Enter Name"
                      required
                    />
                  </label>
                  <label className="field">
                    <span className="field__label">Phone number</span>
                    <input
                      value={booking.phone}
                      onChange={(e) => setBooking((b) => ({ ...b, phone: e.target.value }))}
                      placeholder="Please Enter Mobile Number"
                      inputMode="numeric"
                      required
                    />
                  </label>
                </div>

                <label className="field">
                  <span className="field__label">Area / Locality</span>
                  <input
                    value={booking.area}
                    onChange={(e) => setBooking((b) => ({ ...b, area: e.target.value }))}
                    placeholder="e.g., Hitech City, Hyderabad"
                    required
                  />
                </label>

                <label className="field">
                  <span className="field__label">Issue description</span>
                  <textarea
                    value={booking.issue}
                    onChange={(e) => setBooking((b) => ({ ...b, issue: e.target.value }))}
                    placeholder="e.g., water not draining, machine stops after starting"
                    rows={4}
                    required
                  />
                </label>

                <label className="field">
                  <span className="field__label">Preferred time slot</span>
                  <select value={booking.slot} onChange={(e) => setBooking((b) => ({ ...b, slot: e.target.value }))} required>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                {error ? <p className="formError" role="alert">{error}</p> : null}
                {submitted ? <p className="formSuccess">Booking received! We’ll contact you shortly.</p> : null}

                <div className="formActions">
                  <button className="btn btn--primary" type="submit" disabled={submitted}>
                    {submitted ? 'Submitting...' : 'Confirm appointment'}
                  </button>
                  
                  <a className="btn btn--primary btn--block" href={`tel:${phoneNumber}`}>
                    Or call directly
                  </a>
                </div>

                <p className="formFinePrint">
                  By submitting, you agree to be contacted for service scheduling. 
                </p>
              </form>

              <aside className="sideCard" aria-label="Service info">
                <h3>What happens next?</h3>
                <ol className="steps">
                  <li>We review your request</li>
                  <li>Technician calls to confirm the slot</li>
                  <li>On-site diagnosis & repair</li>
                  <li>Warranty details provided</li>
                </ol>

                <div className="sideDivider" />

                <div className="sideQuick">
                  <div className="sideQuick__label">Need urgent help?</div>
                  <a className="btn btn--primary btn--block" href={`tel:${phoneNumber}`}>
                    Call Now
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <div className="ticks" aria-hidden="true" />
        <section id="spacer" className="footerSpacer" aria-hidden="true" />
      </main>

      <footer className="footer" aria-label="Footer">
        <div className="container footer__inner">
          <div>
            <div className="footer__brand">Washing Machine Repair</div>
            <div className="footer__small">Fast on-site repairs • Genuine parts • Warranty on service</div>
          </div>

          <div className="footer__links">
            <button className="footerLink footerLink--accent" type="button" onClick={() => onNav('home')}>
              Home
            </button>
            <button className="footerLink footerLink--accent" type="button" onClick={() => onNav('services')}>
              Services
            </button>
            <button className="footerLink footerLink--accent" type="button" onClick={() => onNav('about')}>
              About
            </button>
            <button className="footerLink footerLink--accent" type="button" onClick={() => onNav('book')}>
              Book
            </button>
          </div>

          <div className="footer__cta">
            <a className="btn btn--primary btn--block" href={`tel:${phoneNumber}`}>
              {phoneNumber}
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App

