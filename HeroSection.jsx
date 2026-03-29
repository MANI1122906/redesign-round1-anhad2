import React, { useEffect, useRef } from 'react'
import './HeroSection.css'

const phones = [
  {
    id: 1,
    label: 'Chat GPT GO',
    style: 'left',
    content: (
      <div className="phone-content">
        <div className="phone-app-label">⊕ Chat GPT GO</div>
        <div className="phone-greeting"><strong>Hello Saad,</strong><br />How can I help<br />you today?</div>
        <div className="phone-input-bar">+ Ask anything...</div>
      </div>
    )
  },
  {
    id: 2,
    label: 'Chat GPT GO',
    style: 'center',
    content: (
      <div className="phone-content center">
        <div className="phone-app-label center-label">⊕ Chat GPT GO</div>
        <div className="phone-orb"></div>
        <div className="phone-greeting center-greeting">How can I help<br />you today?</div>
        <div className="phone-input-bar">+ Ask anything...</div>
      </div>
    )
  },
  {
    id: 3,
    label: 'Chat GPT GO',
    style: 'right',
    content: (
      <div className="phone-content">
        <div className="phone-app-label">⊕ Chat GPT GO</div>
        <div className="phone-greeting"><strong>Hello Saad,</strong><br />How can I help<br />you today?</div>
        <div className="phone-input-bar">+ Ask anything...</div>
      </div>
    )
  },
]

export default function HeroSection() {
  const phonesRef = useRef(null)

  useEffect(() => {
    const el = phonesRef.current
    if (!el) return
    let frame
    let start = null
    const animate = (ts) => {
      if (!start) start = ts
      const t = (ts - start) / 1000
      const cards = el.querySelectorAll('.phone-card')
      cards[0].style.transform = `translateY(${Math.sin(t * 0.7) * 8}px) rotate(-6deg)`
      cards[1].style.transform = `translateY(${Math.sin(t * 0.7 + 1) * 8}px) translateY(-16px)`
      cards[2].style.transform = `translateY(${Math.sin(t * 0.7 + 2) * 8}px) rotate(6deg)`
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section className="hero-section">
      {/* Navbar */}
      <nav className="hero-nav">
        <div className="hero-nav-logo"></div>
        <div className="hero-nav-links">
          <a href="#">Components</a>
          <a href="#">Snippets</a>
          <a href="#">Templates</a>
        </div>
        <button className="hero-nav-cta">Try for Free</button>
      </nav>

      {/* Hero content */}
      <div className="hero-body">
        <div className="hero-badge">Join Our Waitlist and claim instant offer</div>
        <h1 className="hero-headline">
          Transform Ideas into<br />Reality With <em>Vynk</em>
        </h1>
        <p className="hero-sub">
          Roll up beautiful UIs effortlessly by using Vynk CLI in minutes so that you can<br />
          focus on building the core of your product.
        </p>
        <button className="hero-cta">Try for Free</button>
      </div>

      {/* Phone mockups */}
      <div className="hero-phones" ref={phonesRef}>
        {phones.map((phone) => (
          <div key={phone.id} className={`phone-card phone-${phone.style}`}>
            <div className="phone-frame">
              <div className="phone-notch"></div>
              <div className="phone-status">9:41</div>
              {phone.content}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
