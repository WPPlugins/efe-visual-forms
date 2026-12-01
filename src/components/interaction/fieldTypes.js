import { getFieldTypes } from '../../extensions/registry'

// Field types offered by the grid column "Add Field" menu: every palette field (same names as the palette), except
// containers that can't live in a column. Registered field types are added by getColumnFieldTypes().
export const COLUMN_FIELD_TYPES = [
  { type: 'grid', label: 'Grid Section' },
  { type: 'static-content', label: 'Static Content' },
  { type: 'text', label: 'Single Line Text' },
  { type: 'textarea', label: 'Paragraph Text' },
  { type: 'select', label: 'Drop Down' },
  { type: 'number', label: 'Number' },
  { type: 'checkbox', label: 'Checkboxes' },
  { type: 'radio', label: 'Radio Buttons' },
  { type: 'switch', label: 'Switch' },
  { type: 'html', label: 'HTML' },
  { type: 'section', label: 'Section' },
  { type: 'submit', label: 'Submit' },
  { type: 'consent', label: 'Terms & Consent' },
  { type: 'name', label: 'Name' },
  { type: 'date', label: 'Date' },
  { type: 'time', label: 'Time' },
  { type: 'tel', label: 'Phone' },
  { type: 'address', label: 'Address' },
  { type: 'url', label: 'Website' },
  { type: 'email', label: 'Email' },
  { type: 'password', label: 'Password' },
  { type: 'hidden', label: 'Hidden' },
  { type: 'image', label: 'Image' },
  { type: 'captcha', label: 'CAPTCHA' },
  { type: 'promo-banner', label: 'Promo Banner' },
  { type: 'trust-badges', label: 'Trust Badges' },
  { type: 'faq-accordion', label: 'FAQ Accordion' },
  { type: 'countdown-banner', label: 'Countdown' },
]

/** The column menu list with the registered field types (`columnAddable: false` and `allowInColumns: false` excluded). */
export function getColumnFieldTypes() {
  const out = [...COLUMN_FIELD_TYPES]
  getFieldTypes()
    .filter((def) => !def.hidden && def.columnAddable !== false && def.allowInColumns !== false)
    .forEach((def) => {
      const item = { type: def.type, label: def.columnLabel || def.label || def.type }
      const existing = out.findIndex((i) => i.type === def.type)
      if (existing >= 0) out.splice(existing, 1)
      const anchor = def.columnAfter !== undefined ? def.columnAfter : def.after
      const at = out.findIndex((i) => i.type === anchor)
      if (at >= 0) out.splice(at + 1, 0, item)
      else out.push(item)
    })
  return out
}

// Default choices for new choice fields (same as palette click and drag).
export const DEFAULT_CHOICES = [
  { label: 'First Choice', value: 'first_choice' },
  { label: 'Second Choice', value: 'second_choice' },
  { label: 'Third Choice', value: 'third_choice' },
]

/** Spec passed to createFieldWithDefaults for a new field of `type` (palette defaults). */
export const newFieldSpec = (type, label) => ({
  type,
  name: label,
  ...(['checkbox', 'radio', 'select'].includes(type) ? { options: DEFAULT_CHOICES.map((o) => ({ ...o })) } : {}),
  ...(type === 'grid' ? { columns: { 'col-0': [], 'col-1': [] } } : {}),
})
