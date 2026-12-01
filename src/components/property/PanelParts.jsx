import React from 'react'
import InfoTip from './InfoTip'

/** storefront-style setting label: "text-sm font-medium mb-2 flex items-center" + help icon. */
export function SettingLabel({ children, tip, htmlFor, className = '' }) {
  return (
    <label htmlFor={htmlFor} className={`flex items-center text-sm font-medium text-gray-700 mb-1.5 ${className}`}>
      <span>{children}</span>
      {tip && <InfoTip content={tip} />}
    </label>
  )
}

/** the reference builder accordion section (General / Appearance / Advanced) with a +/- indicator. */
export function AccordionSection({ id, title, open, onToggle, children }) {
  const panelId = `wpvfb-prop-section-${id}`
  return (
    <div className="tab" data-prop-section={id}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex justify-between items-center w-full px-3 py-2 text-sm font-bold text-left text-gray-800 bg-gray-100 hover:bg-gray-50 focus:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-gray-400 border-b border-gray-300 cursor-pointer"
      >
        <span>{title}</span>
        <span aria-hidden="true" className="text-base leading-none text-gray-500">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div id={panelId} role="region" aria-label={`${title} settings`} className="px-3 py-4 border-b border-gray-200 bg-white">
          {children}
        </div>
      )}
    </div>
  )
}
