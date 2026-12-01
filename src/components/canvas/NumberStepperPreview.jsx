import React from 'react'

// Number field "stepper-slider" style, drawn with the storefront markup (includes/render/fields/trait-choice.php
// render_number_field, stepper-slider branch).

const num = (v) => {
  const n = parseFloat(v)
  return Number.isFinite(n) ? n : 0
}
const nullish = (v) => v === undefined || v === null
const or = (...vals) => {
  for (const v of vals) if (v) return v
  return vals[vals.length - 1]
}

/** Stepper value shown before any interaction: defaultValue, else min, else 1 (render_number_field). */
export const stepperDefault = (f) => {
  if (f.defaultValue !== undefined && f.defaultValue !== '' && f.defaultValue !== null) return num(f.defaultValue)
  return nullish(f.min) ? 1 : num(f.min)
}

/** Number field, `numberStyle: 'stepper-slider'` (label and description live inside the box). */
export function NumberStepperPreview({ field, gs, value, onChange, interactive, label }) {
  const minV = nullish(field.min) ? 1 : num(field.min)
  const maxV = nullish(field.max) ? 10 : num(field.max)
  const step = nullish(field.step) ? 1 : num(field.step)
  const v = nullish(value) || value === '' ? stepperDefault(field) : num(value)
  const accent = or(gs.submitBackgroundColor, '#EA580C')
  const pct = maxV > minV ? ((v - minV) / (maxV - minV)) * 100 : 0
  const set = (n) => interactive && onChange(Math.min(maxV, Math.max(minV, n)))
  const btn = { width: 28, height: 28, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 14, fontWeight: 'bold', color: '#374151', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }
  return (
    <div style={{ backgroundColor: or(field.backgroundColor, '#F9FAFB'), border: `1px solid ${or(field.borderColor, '#E5E7EB')}`, borderRadius: `${or(field.borderRadius, 16)}px`, padding: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div>
          {label}
          {field.description ? <span style={{ color: '#6B7280', fontSize: 11, display: 'block' }}>{field.description}</span> : null}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 12, padding: 4, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
          <button type="button" tabIndex={-1} onClick={() => set(v - step)} style={btn}>—</button>
          <span style={{ width: 24, textAlign: 'center', fontSize: 14, fontWeight: 900, color: accent }}>{v}</span>
          <button type="button" tabIndex={-1} onClick={() => set(v + step)} style={btn}>+</button>
        </div>
      </div>
      <div style={{ marginTop: 14 }}>
        <input
          type="range"
          min={minV}
          max={maxV}
          step={step}
          value={v}
          readOnly={!interactive}
          onChange={(e) => set(Number(e.target.value))}
          style={{ width: '100%', accentColor: accent, height: 8, borderRadius: 8, cursor: 'pointer', background: `linear-gradient(to right, ${accent} 0%, ${accent} ${pct}%, #E5E7EB ${pct}%, #E5E7EB 100%)`, margin: 0 }}
        />
      </div>
    </div>
  )
}
