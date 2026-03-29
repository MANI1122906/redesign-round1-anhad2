import React, { useState } from 'react'
import handsImg from './assets/hands.svg'
import cassetteImg from './assets/cassette.svg'
import './SharedLayout.css'

const items = [
  {
    id: 1,
    name: 'Skilled Fingers Series',
    eth: '0.855',
    tag: '#209',
    img: handsImg,
    bg: '#ede8f5',
  },
  {
    id: 2,
    name: 'Vibrant Vibes Series',
    eth: '0.209',
    tag: '#808',
    img: cassetteImg,
    bg: '#dceeff',
  },
]

const views = [
  { id: 'list', icon: '⇅', label: 'List view' },
  { id: 'card', icon: '⊞', label: 'Card view' },
  { id: 'pack', icon: '◎', label: 'Pack view' },
]

export default function SharedLayout() {
  const [activeView, setActiveView] = useState('pack')

  return (
    <div className="sl-wrapper">
      <div className="sl-container">
        <h2 className="sl-title">Collectibles</h2>

        {/* View Toggle */}
        <div className="sl-tabs">
          {views.map(v => (
            <button
              key={v.id}
              className={`sl-tab ${activeView === v.id ? 'active' : ''}`}
              onClick={() => setActiveView(v.id)}
            >
              <span className="sl-tab-icon">{v.icon}</span>
              {v.label}
            </button>
          ))}
        </div>

        <div className="sl-divider" />

        {/* List View */}
        {activeView === 'list' && (
          <div className="sl-list" key="list">
            {items.map((item, i) => (
              <div
                className="sl-list-item"
                key={item.id}
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div className="sl-list-thumb" style={{ background: item.bg }}>
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="sl-list-info">
                  <div className="sl-list-name">{item.name}</div>
                  <div className="sl-list-price"><strong>{item.eth}</strong> ETH</div>
                </div>
                <div className="sl-list-tag">
                  <span className="sl-dot" />
                  {item.tag}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Card View */}
        {activeView === 'card' && (
          <div className="sl-cards" key="card">
            {items.map((item, i) => (
              <div
                className="sl-card"
                key={item.id}
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div className="sl-card-img" style={{ background: item.bg }}>
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="sl-card-info">
                  <div className="sl-card-name">{item.name}</div>
                  <div className="sl-card-row">
                    <span className="sl-card-price"><strong>{item.eth}</strong> ETH</span>
                    <span className="sl-card-tag">
                      <span className="sl-dot" />
                      {item.tag}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pack View */}
        {activeView === 'pack' && (
          <div className="sl-pack" key="pack">
            <div className="sl-pack-stack">
              <div
                className="sl-pack-img sl-pack-img-back"
                style={{ background: items[0].bg }}
              >
                <img src={items[0].img} alt={items[0].name} />
              </div>
              <div
                className="sl-pack-img sl-pack-img-front"
                style={{ background: items[1].bg }}
              >
                <img src={items[1].img} alt={items[1].name} />
              </div>
            </div>
            <div className="sl-pack-label">2 Collectibles</div>
            <div className="sl-pack-eth">
              <strong>1.064</strong> ETH
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
