// Shared helpers for the entries screen and the forms list.
import { getFieldType } from '../extensions/registry'

// Field types that never carry a submitted value (mirrors WPVFB_API::LAYOUT_TYPES). Registered field types declare
// it with `noValue: true`.
export const LAYOUT_TYPES = [
  'grid', 'section', 'static-content', 'html', 'image', 'submit',
  'promo-banner', 'trust-badges', 'faq-accordion', 'countdown-banner',
]
export const isLayoutType = (type) => LAYOUT_TYPES.includes(type) || Boolean(getFieldType(type)?.noValue)

const NAME_PARTS = ['prefix', 'first', 'middle', 'last', 'suffix']

// Entry values can be strings, choice lists, composite objects (name, address) or lists of rows.
export const formatEntryValue = (value) => {
  if (value === null || value === undefined) return ''
  if (Array.isArray(value)) {
    const nested = value.some((v) => typeof v === 'object' && v !== null)
    return value.map(formatEntryValue).filter(Boolean).join(nested ? ' | ' : ', ')
  }
  if (typeof value === 'object') {
    const keys = Object.keys(value)
    if (keys.length > 0 && keys.every((k) => NAME_PARTS.includes(k)) && ('first' in value || 'last' in value)) {
      return NAME_PARTS.map((k) => formatEntryValue(value[k]).trim()).filter(Boolean).join(' ')
    }
    return Object.entries(value)
      .map(([k, v]) => [k, formatEntryValue(v)])
      .filter(([, v]) => v !== '')
      .map(([k, v]) => `${k}: ${v}`)
      .join('; ')
  }
  return String(value)
}

// Input fields in display order; grid columns are expanded so nested fields get a column too.
export const flattenInputFields = (fields) => {
  const out = []
  const walk = (list) => {
    if (!Array.isArray(list)) return
    list.forEach((f) => {
      if (!f || typeof f !== 'object') return
      if (f.type === 'grid') {
        const cols = f.columns
        const colLists = Array.isArray(cols) ? cols : (cols && typeof cols === 'object' ? Object.values(cols) : [])
        colLists.forEach(walk)
        return
      }
      if (!f.id || isLayoutType(f.type)) return
      out.push(f)
    })
  }
  walk(fields)
  return out
}

export const fieldLabel = (f) => String(f.label || f.name || f.id).replace(/<[^>]*>/g, '').trim() || f.id

export const downloadBlob = (content, fileName, type) => {
  const blob = content instanceof Blob ? content : new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const slugify = (s) => String(s || 'form').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'form'

