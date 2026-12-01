import React, { useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { HelpCircle } from 'lucide-react'

/**
 * Lightweight accessible tooltip (the reference builder uses Tippy + fa-question-circle).
 * Rendered through a portal with fixed positioning so it is never clipped by
 * the scrolling sidebar / drawer containers.
 */
export default function InfoTip({ content, className = '' }) {
  const id = useId()
  const ref = useRef(null)
  const [pos, setPos] = useState(null)

  const show = () => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const width = 240
    let left = r.left + r.width / 2 - width / 2
    left = Math.max(8, Math.min(left, window.innerWidth - width - 8))
    const above = r.top > 80
    // Tailwind is scoped to `.wpvfb-builder` (important selector), so portal into that root.
    const root = el.closest('.wpvfb-builder') || document.body
    setPos({ left, width, top: above ? r.top - 8 : r.bottom + 8, above, root })
  }
  const hide = () => setPos(null)

  if (!content) return null

  return (
    <>
      <span
        ref={ref}
        tabIndex={0}
        role="button"
        aria-label="More info"
        aria-describedby={pos ? id : undefined}
        data-infotip=""
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); pos ? hide() : show() }}
        className={`ml-1 inline-flex items-center text-gray-400 hover:text-gray-600 cursor-pointer align-middle focus:outline-none focus-visible:ring-1 focus-visible:ring-gray-400 rounded-full ${className}`}
      >
        <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
      {pos && typeof document !== 'undefined' && createPortal(
        <div
          id={id}
          role="tooltip"
          className="wpvfb-infotip pointer-events-none fixed z-[100000] rounded-md bg-gray-900 px-2.5 py-1.5 text-xs leading-snug text-white shadow-lg"
          style={{
            position: 'fixed',
            zIndex: 100000,
            backgroundColor: '#111827',
            color: '#fff',
            left: pos.left,
            top: pos.top,
            maxWidth: pos.width,
            transform: pos.above ? 'translateY(-100%)' : 'none',
          }}
        >
          {content}
        </div>,
        pos.root
      )}
    </>
  )
}
