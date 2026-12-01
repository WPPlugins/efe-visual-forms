// Merge tags offered by the Submit Actions and Notifications editors. The server resolves the same tags
// (WPVFB_API::merge_tags): {field_<id>} for every field including fields inside grid columns, the {Label}/{name}
// aliases, {form_title}, {entry_id}, {entry_date}, {all_fields} and {quiz_score}. Extensions add tags with the
// `mergeTags.general` filter: (tags, flatFields) → tags.
import { applyFilters, getFieldType } from '../../extensions/registry'

// Field types without a submitted value (the server skips them).
const NO_VALUE_TYPES = new Set(['grid', 'section', 'static-content', 'html', 'image', 'submit', 'submit_button', 'promo-banner', 'trust-badges', 'faq-accordion', 'countdown-banner', 'captcha', 'password'])

const stripTags = (s) => String(s ?? '').replace(/<[^>]*>/g, '').trim()

/** Every field that carries a value, grid columns flattened; `path` names the grid for nested fields. */
export function flattenTagFields(fields, path = '') {
  const out = []
  ;(Array.isArray(fields) ? fields : []).forEach((f) => {
    if (!f || typeof f !== 'object' || !f.type) return
    const name = stripTags(f.label || f.name) || f.type
    if (f.type === 'grid' && f.columns && typeof f.columns === 'object') {
      Object.values(f.columns).forEach((col) => out.push(...flattenTagFields(col, name)))
      return
    }
    if (NO_VALUE_TYPES.has(f.type) || getFieldType(f.type)?.noValue) return
    out.push({ id: f.id, type: f.type, label: name, path, field: f })
  })
  return out
}

/** Picker entries: [{ tag, label, group }]. */
export function mergeTagOptions(fields, { allFields = true } = {}) {
  const flat = flattenTagFields(fields)
  const hasPoints = flat.some((f) => Array.isArray(f.field.options) && f.field.options.some((o) => o && (Number(o.points) || Number(o.score))))
  const general = [
    ...(allFields ? [{ tag: '{all_fields}', label: 'All fields (table)' }] : []),
    { tag: '{form_title}', label: 'Form title' },
    { tag: '{entry_id}', label: 'Entry ID' },
    { tag: '{entry_date}', label: 'Entry date' },
    ...(hasPoints ? [{ tag: '{quiz_score}', label: 'Quiz score' }] : []),
  ]
  const generalTags = (applyFilters('mergeTags.general', general, flat) || general).map((t) => ({ ...t, group: 'Form' }))
  const fieldTags = flat.map((f) => ({ tag: `{field_${f.id}}`, label: f.path ? `${f.label} (${f.path})` : f.label, group: 'Fields' }))
  return [...generalTags, ...fieldTags]
}

/** Email fields for "Send to field", grid columns included. */
export const emailTagFields = (fields) => flattenTagFields(fields).filter((f) => f.type === 'email')

const TAG_RE = /^\{[^{}]+\}$/
const EMAIL_RE = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/

/** Comma/semicolon separated list where every item is an email or a merge tag. Returns the bad items. */
export function invalidEmailItems(list) {
  return String(list || '')
    .split(/[,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((s) => !EMAIL_RE.test(s) && !TAG_RE.test(s))
}

export const isValidEmail = (s) => EMAIL_RE.test(String(s || '').trim())

export const plainText = stripTags
