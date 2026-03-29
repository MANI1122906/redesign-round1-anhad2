import React, { useState } from 'react'
import HeroSection from './HeroSection'
import SharedLayout from './SharedLayout'
import InboxPopup from './InboxPopup'
import './App.css'

const tabs = [
{ id: 'hero', label: '3 — Hero Section' },
{ id: 'shared', label: '2 — Shared Layout' },
{ id: 'popup', label: '1 — Popup' },
]

export default function App() {
const [active, setActive] = useState('hero')

return ( <div className="app-wrapper"> <nav className="app-nav"> <span className="app-nav-title">
Re:Design <em>Round 1</em> </span>

    <div className="app-nav-tabs">
      {tabs.map((t) => (
        <button
          key={t.id}
          className={`app-nav-tab ${active === t.id ? 'active' : ''}`}
          onClick={() => setActive(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  </nav>

  <main className="app-main">
    {active === 'hero' && <HeroSection />}
    {active === 'shared' && <SharedLayout />}
    {active === 'popup' && <InboxPopup />}
  </main>
</div>
  )
}
