import React, { useState } from 'react'
import {
  Megaphone,
  ShieldCheck,
  HelpCircle,
  Timer,
  Minus,
  Plus,
  Trash2,
  ExternalLink,
} from 'lucide-react'

export default function UtilityFieldSettings({ field, onUpdate }) {
  const type = field.type

  if (type === 'promo-banner') {
    // the reference builder keys (read by the storefront and canvas) first, then the keys this panel wrote before.
    const bannerTitle = field.bannerMessage || field.bannerTitle || 'Get 10% off when you complete this form!'
    const bannerSubtitle = field.bannerSubtitle || 'Use code FLASH20 at checkout'
    const buttonText = field.buttonText || 'Claim Offer'
    const buttonLink = field.buttonLink || '#'
    const bannerBgColor = field.backgroundColor || field.bannerBgColor || '#3B82F6'
    const bannerTextColor = field.textColor || field.bannerTextColor || '#FFFFFF'
    const dismissible = field.allowClose ?? field.dismissible ?? true

    return (
      <div className="space-y-3 pt-2 border-t border-slate-100 text-xs">
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
          <Megaphone className="w-3.5 h-3.5 text-gray-700" /> Promo Banner Settings
        </label>

        <div>
          <label className="block text-[11px] text-gray-500 mb-0.5">Banner Heading</label>
          <input
            type="text"
            value={bannerTitle}
            onChange={(e) => onUpdate({ bannerMessage: e.target.value })}
            className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-md"
          />
        </div>

        <div>
          <label className="block text-[11px] text-gray-500 mb-0.5">Subtitle / Description</label>
          <input
            type="text"
            value={bannerSubtitle}
            onChange={(e) => onUpdate({ bannerSubtitle: e.target.value })}
            className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-md"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[11px] text-gray-500 mb-0.5">CTA Button Text</label>
            <input
              type="text"
              value={buttonText}
              onChange={(e) => onUpdate({ buttonText: e.target.value })}
              className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-md"
            />
          </div>
          <div>
            <label className="block text-[11px] text-gray-500 mb-0.5">Button Link</label>
            <input
              type="text"
              value={buttonLink}
              onChange={(e) => onUpdate({ buttonLink: e.target.value })}
              className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-md"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[10px] text-gray-500 mb-0.5">Background Color</label>
            <div className="flex items-center gap-1">
              <input
                type="color"
                value={bannerBgColor}
                onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
                className="w-6 h-6 rounded cursor-pointer p-0 border border-slate-200"
              />
              <input
                type="text"
                value={bannerBgColor}
                onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
                className="w-full text-[11px] px-1 py-1 border border-slate-200 rounded font-mono"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] text-gray-500 mb-0.5">Text Color</label>
            <div className="flex items-center gap-1">
              <input
                type="color"
                value={bannerTextColor}
                onChange={(e) => onUpdate({ textColor: e.target.value })}
                className="w-6 h-6 rounded cursor-pointer p-0 border border-slate-200"
              />
              <input
                type="text"
                value={bannerTextColor}
                onChange={(e) => onUpdate({ textColor: e.target.value })}
                className="w-full text-[11px] px-1 py-1 border border-slate-200 rounded font-mono"
              />
            </div>
          </div>
        </div>

        <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={dismissible}
            onChange={(e) => onUpdate({ allowClose: e.target.checked })}
            className="rounded text-gray-900 focus:ring-gray-900"
          />
          <span>Allow visitor to dismiss banner (X)</span>
        </label>
      </div>
    )
  }

  if (type === 'trust-badges') {
    // trustBadges / badgeColor are the the reference builder keys the storefront reads; badges / iconColor are older panel keys.
    // Defaults are the storefront's defaults plus the guarantee badge, switched off.
    const source = Array.isArray(field.trustBadges) && field.trustBadges.length
      ? field.trustBadges
      : Array.isArray(field.badges) && field.badges.length
        ? field.badges
        : [
            { id: 'ssl', type: 'ssl', label: 'SSL Secure Connection', enabled: true },
            { id: 'shipping', type: 'shipping', label: 'Free Shipping Worldwide', enabled: true },
            { id: 'support', type: 'support', label: '24/7 Dedicated Support', enabled: true },
            { id: 'guarantee', type: 'guarantee', label: '30-Day Money Back', enabled: false },
          ]
    const badges = source
      .filter((b) => b && (typeof b === 'string' || typeof b === 'object'))
      .map((b) => (typeof b === 'string' ? { id: b, type: b, label: b } : { ...b, id: b.id || b.type || b.icon, type: b.type || b.id || b.icon }))
    const iconColor = field.badgeColor || field.iconColor || '#6B7280'

    const handleUpdateBadge = (index, updates) => {
      const updated = badges.map((b, idx) => (idx === index ? { ...b, ...updates } : b))
      onUpdate({ trustBadges: updated })
    }

    return (
      <div className="space-y-3 pt-2 border-t border-slate-100 text-xs">
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Trust Badges Settings
        </label>

        <div className="space-y-2">
          {badges.map((b, idx) => (
            <div key={b.id || idx} className="p-2 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={b.enabled !== false}
                  onChange={(e) => handleUpdateBadge(idx, { enabled: e.target.checked })}
                  className="rounded text-gray-900 focus:ring-gray-900"
                />
                <span className="font-semibold text-slate-700 capitalize">{b.id} Badge</span>
              </label>
              {b.enabled !== false && (
                <input
                  type="text"
                  value={b.label}
                  onChange={(e) => handleUpdateBadge(idx, { label: e.target.value })}
                  className="w-full text-xs px-2 py-1 bg-white border border-slate-200 rounded"
                />
              )}
            </div>
          ))}
        </div>

        <div>
          <label className="block text-[10px] text-slate-500 mb-0.5">Icon Highlight Color</label>
          <div className="flex items-center gap-1">
            <input
              type="color"
              value={iconColor}
              onChange={(e) => onUpdate({ badgeColor: e.target.value })}
              className="w-6 h-6 rounded cursor-pointer p-0 border border-slate-200"
            />
            <input
              type="text"
              value={iconColor}
              onChange={(e) => onUpdate({ badgeColor: e.target.value })}
              className="w-full text-[11px] px-1 py-1 border border-slate-200 rounded font-mono"
            />
          </div>
        </div>
      </div>
    )
  }

  if (type === 'faq-accordion') {
    const items = field.faqItems || [
      { question: 'What is your refund policy?', answer: 'We offer a 30-day no-questions-asked refund policy on all eligible purchases.' },
      { question: 'How quickly is my order processed?', answer: 'Orders are processed instantly and fulfillment typically takes 24-48 business hours.' },
      { question: 'Can I cancel or modify my submission?', answer: 'Yes, you can edit your submission through the confirmation email link.' },
    ]

    const handleAddItem = () => {
      const updated = [...items, { question: `Question ${items.length + 1}`, answer: 'Answer details...' }]
      onUpdate({ faqItems: updated })
    }

    const handleUpdateItem = (index, updates) => {
      const updated = items.map((it, idx) => (idx === index ? { ...it, ...updates } : it))
      onUpdate({ faqItems: updated })
    }

    const handleRemoveItem = (index) => {
      if (items.length <= 1) return
      const updated = items.filter((_, idx) => idx !== index)
      onUpdate({ faqItems: updated })
    }

    return (
      <div className="space-y-3 pt-2 border-t border-slate-100 text-xs">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-gray-700" /> FAQ Accordion ({items.length})
          </label>
          <button
            type="button"
            onClick={handleAddItem}
            className="flex items-center gap-1 text-[11px] font-medium text-gray-800 hover:text-black bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded transition-colors cursor-pointer"
          >
            <Plus className="w-3 h-3" /> Add FAQ
          </button>
        </div>

        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {items.map((item, idx) => (
            <div key={idx} className="p-2 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
              <div className="flex items-center justify-between gap-1">
                <input
                  type="text"
                  value={item.question}
                  onChange={(e) => handleUpdateItem(idx, { question: e.target.value })}
                  placeholder="Question..."
                  className="flex-1 text-xs px-2 py-1 bg-white border border-slate-200 rounded font-medium"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveItem(idx)}
                  className="p-1 text-slate-400 hover:text-rose-500"
                  disabled={items.length <= 1}
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
              <textarea
                rows={2}
                value={item.answer}
                onChange={(e) => handleUpdateItem(idx, { answer: e.target.value })}
                placeholder="Answer..."
                className="w-full text-xs px-2 py-1 bg-white border border-slate-200 rounded"
              />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (type === 'countdown-banner') {
    const targetDate = field.targetDate || new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 16)
    // the reference builder keys (read by the storefront and canvas) first, then the keys this panel wrote before.
    const countdownTitle = field.countdownText || field.countdownTitle || 'Hurry, offer ends in:'
    const expiryAction = ({ show_message: 'text', hide_form: 'hide' })[field.expiryAction] || field.expiryAction || 'text'
    const expiryMessage = field.expiryText || field.expiryMessage || 'This offer has expired!'
    const timerBgColor = field.timerBgColor || '#1E1B4B'

    return (
      <div className="space-y-3 pt-2 border-t border-slate-100 text-xs">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Timer className="w-3.5 h-3.5 text-amber-500" /> Countdown Timer
        </label>

        <div>
          <label className="block text-[11px] text-slate-500 mb-0.5">Timer Headline</label>
          <input
            type="text"
            value={countdownTitle}
            onChange={(e) => onUpdate({ countdownText: e.target.value })}
            className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-md"
          />
        </div>

        <div>
          <label className="block text-[11px] text-slate-500 mb-0.5">Target End Date & Time</label>
          <input
            type="datetime-local"
            value={targetDate}
            onChange={(e) => onUpdate({ targetDate: e.target.value })}
            className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-md bg-white"
          />
        </div>

        <div>
          <label className="block text-[11px] text-slate-500 mb-0.5">When Countdown Reaches Zero</label>
          <select
            value={expiryAction}
            onChange={(e) => onUpdate({ expiryAction: e.target.value })}
            className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-md bg-white"
          >
            <option value="text">Display Expired Message</option>
            <option value="hide">Hide Banner</option>
            <option value="redirect">Redirect Visitor to URL</option>
          </select>
        </div>

        {expiryAction === 'text' && (
          <div>
            <label className="block text-[11px] text-slate-500 mb-0.5">Expired Message</label>
            <input
              type="text"
              value={expiryMessage}
              onChange={(e) => onUpdate({ expiryText: e.target.value })}
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-md"
            />
          </div>
        )}

        {expiryAction === 'redirect' && (
          <div>
            <label className="block text-[11px] text-slate-500 mb-0.5">Redirect Target URL</label>
            <input
              type="text"
              placeholder="https://..."
              value={field.expiryRedirectUrl || ''}
              onChange={(e) => onUpdate({ expiryRedirectUrl: e.target.value })}
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-md"
            />
          </div>
        )}
      </div>
    )
  }

  if (type === 'section') {
    const headingLevel = field.headingFormat || field.headingLevel || 'h3'
    const dividerStyle = field.dividerStyle || 'solid'
    const dividerColor = field.dividerColor || '#E5E7EB'

    return (
      <div className="space-y-3 pt-2 border-t border-slate-100 text-xs">
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
          <Minus className="w-3.5 h-3.5 text-gray-400" /> Section Heading & Divider
        </label>

        <div>
          <label className="block text-[11px] text-gray-500 mb-0.5">Heading Tag</label>
          <div className="grid grid-cols-3 gap-1.5">
            {['h2', 'h3', 'h4'].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => onUpdate({ headingFormat: lvl })}
                className={`py-1 text-xs rounded border font-bold uppercase transition-all cursor-pointer ${
                  headingLevel === lvl
                    ? 'bg-gray-100 border-gray-900 text-gray-900 shadow-xs'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11px] text-slate-500 mb-0.5">Divider Line Style</label>
          <select
            value={dividerStyle}
            onChange={(e) => onUpdate({ dividerStyle: e.target.value })}
            className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-md bg-white"
          >
            <option value="solid">Solid Line</option>
            <option value="dashed">Dashed Line</option>
            <option value="dotted">Dotted Line</option>
            <option value="none">No Divider Line</option>
          </select>
        </div>

        {dividerStyle !== 'none' && (
          <div>
            <label className="block text-[10px] text-slate-500 mb-0.5">Divider Color</label>
            <div className="flex items-center gap-1">
              <input
                type="color"
                value={dividerColor}
                onChange={(e) => onUpdate({ dividerColor: e.target.value })}
                className="w-6 h-6 rounded cursor-pointer p-0 border border-slate-200"
              />
              <input
                type="text"
                value={dividerColor}
                onChange={(e) => onUpdate({ dividerColor: e.target.value })}
                className="w-full text-[11px] px-1 py-1 border border-slate-200 rounded font-mono"
              />
            </div>
          </div>
        )}
      </div>
    )
  }

  return null
}
