import React, { useEffect, useState } from 'react'
import { Megaphone, AlertTriangle, CheckCircle2, AlertCircle, X, Lock, Truck, Headphones, Award, BadgeCheck, Hourglass } from 'lucide-react'

// Canvas previews for promo banner, trust badges and countdown banner.
// Each reads the the reference builder keys the storefront renderer uses first, then the keys the WP settings panel writes.

const has = (v) => v !== undefined && v !== null && v !== ''

// Promo banner exactly as the storefront prints it (render_promo_banner_field). `field` is the normalized field
// (normalizeField maps the older bannerTitle/bannerBgColor/bannerTextColor/dismissible keys). On the canvas a sticky
// banner stays in the flow (it would cover the builder).
export function PromoBannerPreview({ field }) {
  const icon = { warning: 'fas fa-exclamation-triangle', success: 'fas fa-check-circle', danger: 'fas fa-exclamation-circle' }[field.bannerType] || 'fas fa-bullhorn'
  const radius = field.borderRadius !== undefined ? field.borderRadius : 8
  return (
    <div
      data-promo-banner="true"
      style={{
        borderRadius: `${radius}px`, boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
        backgroundColor: field.backgroundColor || '#3B82F6', color: field.textColor || '#FFFFFF',
        padding: '14px 16px', marginTop: 8, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', flex: 1, paddingRight: 24 }}>
        <span style={{ fontSize: 16, display: 'inline-flex', alignItems: 'center' }}><i className={icon} style={{ marginRight: 8 }} /></span>
        <span style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.4 }}>{field.bannerMessage || 'Get 10% off when you complete this form!'}</span>
        {field.showButton !== false && (
          <span style={{ backgroundColor: field.buttonColor || '#FFFFFF', color: field.buttonTextColor || '#3B82F6', padding: '6px 14px', borderRadius: 6, fontSize: 12, fontWeight: 600, marginLeft: 16, display: 'inline-block' }}>
            {field.buttonText || 'Claim Offer'}
          </span>
        )}
      </div>
      {field.allowClose !== false && (
        <span style={{ opacity: 0.8, padding: 4, display: 'inline-flex', alignItems: 'center' }}><i className="fas fa-times" style={{ fontSize: 14 }} /></span>
      )}
    </div>
  )
}

const BADGE_ICONS = { ssl: 'fas fa-lock', shipping: 'fas fa-truck', support: 'fas fa-headset', guarantee: 'fas fa-award' }

// Trust badges exactly as the storefront prints them (render_trust_badges_field): one badgeColor for icon and text
// (normalizeField falls back to the older iconColor and badges keys).
export function TrustBadgesPreview({ field }) {
  const badges = Array.isArray(field.trustBadges) && field.trustBadges.length ? field.trustBadges : [
    { type: 'ssl', label: 'SSL Secure Connection' },
    { type: 'shipping', label: 'Free Shipping Worldwide' },
    { type: 'support', label: '24/7 Dedicated Support' },
  ]
  const align = field.alignment || 'center'
  const color = field.badgeColor || '#6B7280'
  return (
    <div data-trust-badges="true" style={{ padding: '12px 0', display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center', width: '100%', boxSizing: 'border-box' }}>
      {badges.map((badge, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', fontSize: 12, fontWeight: 500, color, padding: '6px 12px', backgroundColor: 'rgba(243, 244, 246, 0.7)', border: '1px solid rgba(229, 231, 235, 0.8)', borderRadius: 9999, boxShadow: '0 1px 2px rgba(0,0,0,0.02)', margin: 4 }}>
          <i className={BADGE_ICONS[badge && badge.type] || 'fas fa-certificate'} style={{ marginRight: 6 }} />
          <span>{badge && badge.label}</span>
        </div>
      ))}
    </div>
  )
}

const secondsFromField = (field) => {
  if (has(field.countdownTime)) return Math.max(0, Number(field.countdownTime) || 0)
  if (has(field.targetDate)) {
    const t = new Date(field.targetDate).getTime()
    if (!Number.isNaN(t)) return Math.max(0, Math.floor((t - Date.now()) / 1000))
  }
  return 300
}

export function CountdownBannerPreview({ field }) {
  const [left, setLeft] = useState(() => secondsFromField(field))

  useEffect(() => {
    setLeft(secondsFromField(field))
    const id = setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 0)), 1000)
    return () => clearInterval(id)
  }, [field.countdownTime, field.targetDate])

  const bg = field.backgroundColor || field.timerBgColor || '#EF4444'
  const textCol = field.textColor || '#FFFFFF'
  const expired = left <= 0
  const hours = Math.floor(left / 3600)
  const mins = Math.floor((left % 3600) / 60)
  const secs = left % 60
  const box = { backgroundColor: 'rgba(0,0,0,0.15)', padding: '4px 8px', borderRadius: 4, fontSize: 14, fontWeight: 700, minWidth: 20, textAlign: 'center' }
  const pad = (n) => String(n).padStart(2, '0')

  return (
    <div
      data-countdown-banner="true"
      className="w-full flex items-center justify-center"
      style={{
        backgroundColor: bg,
        color: textCol,
        borderRadius: `${field.borderRadius !== undefined ? field.borderRadius : 8}px`,
        padding: '12px 16px',
        marginTop: 8,
        marginBottom: 12,
        gap: 12,
        boxSizing: 'border-box',
      }}
    >
      <div className="flex items-center" style={{ fontSize: 14, fontWeight: 600 }}>
        <Hourglass size={14} style={{ marginRight: 8 }} />
        <span>{expired ? (field.expiryText || field.expiryMessage || 'This offer has expired!') : (field.countdownText || field.countdownTitle || 'Hurry, offer ends in:')}</span>
      </div>
      {!expired && (
        <div className="flex items-center" style={{ gap: 6 }}>
          {hours > 0 && (
            <>
              <div style={box}>{pad(hours)}</div>
              <span style={{ fontWeight: 700 }}>:</span>
            </>
          )}
          <div style={box}>{pad(mins)}</div>
          <span style={{ fontWeight: 700 }}>:</span>
          <div style={{ ...box, color: '#FBBF24' }}>{pad(secs)}</div>
        </div>
      )}
    </div>
  )
}

export default { PromoBannerPreview, TrustBadgesPreview, CountdownBannerPreview }
