import React, { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { useFormStore } from '../../store/useFormStore'
import { defaultPlaceholder } from '../../utils/resolveFieldStyle'

// Field types whose placeholder is edited in place (the reference builder: text, password, number, tel, url, email, textarea, dropdown).
export const PLACEHOLDER_TYPES = ['text', 'password', 'number', 'tel', 'phone', 'url', 'email', 'textarea', 'select', 'dropdown']

const CONTROL_SELECTOR = 'input:not([type=checkbox]):not([type=radio]):not([type=hidden]):not([type=file]), textarea, select'

/**
 * Placeholder editing on the canvas (the reference builder): a click target laid exactly over the control's text area. One
 * click selects the field (its settings open) and turns the overlay into an input styled like the placeholder;
 * Enter or leaving the input saves, Escape reverts. The control itself is never re-rendered while editing.
 */
export default function PlaceholderEditOverlay({ field, viewMode, onSave, children }) {
  const wrapRef = useRef(null)
  const inputRef = useRef(null)
  const [box, setBox] = useState(null)
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState('')
  const cancelled = useRef(false)
  const enabled = viewMode === 'edit' && PLACEHOLDER_TYPES.includes(field.type)

  const measure = useCallback(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const control = wrap.querySelector(CONTROL_SELECTOR)
    if (!control) { setBox(null); return }
    const w = wrap.getBoundingClientRect()
    const r = control.getBoundingClientRect()
    const cs = window.getComputedStyle(control)
    let phColor = cs.color
    try { phColor = window.getComputedStyle(control, '::placeholder').color || cs.color } catch (e) { /* older engines */ }
    const isSelect = control.tagName === 'SELECT'
    const isArea = control.tagName === 'TEXTAREA'
    const bl = parseFloat(cs.borderLeftWidth) || 0
    const bt = parseFloat(cs.borderTopWidth) || 0
    const pl = parseFloat(cs.paddingLeft) || 0
    const pr = parseFloat(cs.paddingRight) || 0
    const pt = parseFloat(cs.paddingTop) || 0
    const pb = parseFloat(cs.paddingBottom) || 0
    const next = {
      left: r.left - w.left + bl,
      top: r.top - w.top + bt,
      // Selects keep their chevron clickable-free area on the right.
      width: Math.max(20, r.width - bl * 2 - (isSelect ? 24 : 0)),
      height: Math.max(16, r.height - bt * 2),
      paddingLeft: pl,
      paddingRight: isSelect ? 0 : pr,
      paddingTop: isArea ? pt : 0,
      paddingBottom: isArea ? pb : 0,
      isArea,
      fontFamily: cs.fontFamily,
      fontSize: cs.fontSize,
      fontWeight: cs.fontWeight,
      lineHeight: cs.lineHeight,
      letterSpacing: cs.letterSpacing,
      textAlign: cs.textAlign,
      color: isSelect ? cs.color : phColor,
      background: cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' ? cs.backgroundColor : '#ffffff',
      radius: cs.borderRadius,
    }
    setBox((prev) => (prev && JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
  }, [])

  useLayoutEffect(() => {
    if (!enabled) return undefined
    measure()
    const wrap = wrapRef.current
    if (!wrap || typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(() => measure())
    ro.observe(wrap)
    return () => ro.disconnect()
  })

  useLayoutEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])

  if (!enabled) return <div className="w-full">{children}</div>

  const shown = field.placeholder || defaultPlaceholder(field.type)
  const start = (e) => {
    e.stopPropagation()
    useFormStore.getState().setActiveFieldId(field.id)
    cancelled.current = false
    setValue(field.placeholder ?? '')
    setEditing(true)
  }
  const finish = () => {
    if (!editing) return
    setEditing(false)
    if (cancelled.current) return
    if (value !== (field.placeholder ?? '')) {
      onSave(value)
      useFormStore.getState().setIsDirty?.(true)
    }
  }

  const common = box ? {
    position: 'absolute', left: box.left, top: box.top, width: box.width, height: box.height, zIndex: 25,
    boxSizing: 'border-box', paddingLeft: box.paddingLeft, paddingRight: box.paddingRight,
  } : null

  return (
    <div ref={wrapRef} className="relative w-full" data-placeholder-host="true">
      {children}
      {box && !editing && (
        <div
          data-canvas-chrome="true"
          data-placeholder-overlay="true"
          role="button"
          tabIndex={-1}
          aria-label="Edit placeholder"
          title="Click to edit placeholder"
          onClick={start}
          className="cursor-text rounded-sm hover:outline hover:outline-1 hover:outline-dashed hover:outline-blue-400"
          style={{ ...common, background: 'transparent' }}
        />
      )}
      {box && editing && React.createElement(box.isArea ? 'textarea' : 'input', {
        ref: inputRef,
        'data-canvas-chrome': 'true',
        'data-placeholder-editor': 'true',
        // Canvas CSS forces inherited fonts and solid borders on inputs; [data-font] keeps the control's font.
        'data-font': '',
        'aria-label': 'Placeholder text',
        ...(box.isArea ? {} : { type: 'text' }),
        value,
        placeholder: shown,
        onChange: (e) => setValue(e.target.value),
        onPointerDown: (e) => e.stopPropagation(),
        onMouseDown: (e) => e.stopPropagation(),
        onClick: (e) => e.stopPropagation(),
        onKeyDown: (e) => {
          e.stopPropagation()
          if (e.key === 'Enter' && !(box.isArea && e.shiftKey)) {
            e.preventDefault()
            e.currentTarget.blur()
          } else if (e.key === 'Escape') {
            e.preventDefault()
            cancelled.current = true
            e.currentTarget.blur()
          }
        },
        onBlur: finish,
        style: {
          ...common,
          paddingTop: box.paddingTop,
          paddingBottom: box.paddingBottom,
          margin: 0,
          borderWidth: 0,
          borderStyle: 'none',
          outline: '1px solid #3b82f6',
          '--wpvfb-font': box.fontFamily,
          borderRadius: box.radius,
          background: box.background,
          color: box.color,
          fontFamily: box.fontFamily,
          fontSize: box.fontSize,
          fontWeight: box.fontWeight,
          lineHeight: box.lineHeight,
          letterSpacing: box.letterSpacing,
          textAlign: box.textAlign,
          resize: 'none',
          boxShadow: 'none',
        },
      })}
    </div>
  )
}
