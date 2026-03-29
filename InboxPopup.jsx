import React, { useState } from 'react'
import './InboxPopup.css'

const initialEmails = [
  {
    id: 1,
    subject: 'Weekly team update',
    preview: 'Hi team, Just a quick update on our progress this week. We\'ve made significant strides in th...',
    checked: true,
  },
  {
    id: 2,
    subject: 'Your subscription confirmation',
    preview: 'Thank you for subscribing to our newsletter! You\'ll now receive updates about our latest...',
    checked: true,
  },
  {
    id: 3,
    subject: 'Invoice #1234 for April',
    preview: 'Your monthly invoice is now available. Please find attached the detailed breakdown of your...',
    checked: false,
  },
  {
    id: 4,
    subject: 'Security alert: New login',
    preview: 'We detected a new sign-in to your account from a new device or location. If this was you...',
    checked: false,
  },
  {
    id: 5,
    subject: 'Upcoming maintenance notice',
    preview: 'Please be advised that our platform will undergo scheduled maintenance this weeken...',
    checked: false,
  },
]

export default function InboxPopup() {
  const [emails, setEmails] = useState(initialEmails)
  const [visible, setVisible] = useState(false)
  const [deleted, setDeleted] = useState([])
  const [showConfirm, setShowConfirm] = useState(false)

  const toggleCheck = (id) => {
    setEmails(prev =>
      prev.map(e => e.id === id ? { ...e, checked: !e.checked } : e)
    )
  }

  const handleDelete = () => {
    const checkedCount = emails.filter(e => e.checked).length
    if (checkedCount === 0) return
    setShowConfirm(true)
  }

  const confirmDelete = () => {
    const checked = emails.filter(e => e.checked).map(e => e.id)
    setDeleted(prev => [...prev, ...checked])
    setEmails(prev => prev.filter(e => !e.checked))
    setShowConfirm(false)
  }

  const cancelDelete = () => {
    setShowConfirm(false)
  }

  const checkedCount = emails.filter(e => e.checked).length
  const visibleEmails = emails.filter(e => !deleted.includes(e.id))

  return (
    <div className="ip-wrapper">
      {/* Trigger button */}
      {!visible && (
        <button className="ip-trigger" onClick={() => setVisible(true)}>
          Open Inbox
        </button>
      )}

      {/* Popup */}
      {visible && (
        <div className="ip-backdrop" onClick={(e) => e.target === e.currentTarget && setVisible(false)}>
          <div className="ip-popup">
            {/* Phone chrome */}
            <div className="ip-phone">
              <div className="ip-notch" />
              <div className="ip-status">9:41</div>

              {/* Header */}
              <div className="ip-header">
                <h2 className="ip-inbox-title">Inbox</h2>
                <button className="ip-delete-btn" onClick={handleDelete} title="Delete selected">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                    <path d="M10 11v6M14 11v6"/>
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                </button>
              </div>

              {/* Email list */}
              <div className="ip-list">
                {visibleEmails.length === 0 && (
                  <div className="ip-empty">All clear! 🎉</div>
                )}
                {visibleEmails.map((email, i) => (
                  <div
                    key={email.id}
                    className={`ip-item ${email.checked ? 'checked' : ''}`}
                    style={{ animationDelay: `${i * 0.05}s` }}
                    onClick={() => toggleCheck(email.id)}
                  >
                    <div className="ip-item-content">
                      <div className="ip-item-subject">{email.subject}</div>
                      <div className="ip-item-preview">{email.preview}</div>
                    </div>
                    <div className={`ip-checkbox ${email.checked ? 'checked' : ''}`}>
                      {email.checked && (
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6l3 3 5-5" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Confirmation overlay */}
              {showConfirm && (
                <div className="ip-confirm-overlay">
                  <div className="ip-confirm-box">
                    <div className="ip-confirm-count">{checkedCount} item{checkedCount > 1 ? 's' : ''}</div>
                    <div className="ip-confirm-text">Are you sure you want to delete these entries? You can't undo this action.</div>
                    <button className="ip-confirm-delete" onClick={confirmDelete}>Delete</button>
                    <button className="ip-confirm-cancel" onClick={cancelDelete}>Cancel</button>
                  </div>
                </div>
              )}

              {/* Bottom bar */}
              <div className="ip-bottom-bar" />
            </div>
          </div>
        </div>
      )}

      {!visible && (
        <p className="ip-hint">Click the button above to open the inbox popup</p>
      )}
    </div>
  )
}
