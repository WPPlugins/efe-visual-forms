// Choice option edits made on the canvas.

const PRICE_SUFFIX = /\s*[—–-]\s*[+]?\$[\d,.]+$/

/**
 * Choice cards show the option title without its " — $price" suffix (storefront render_checkbox_field strips it).
 * When the title is edited inline, the original suffix is kept on the saved label so other displays, entries and
 * emails still read "Title — $10"; the price itself stays in `price`.
 */
export function withPriceSuffix(originalLabel, newTitle) {
  const m = String(originalLabel ?? '').match(PRICE_SUFFIX)
  if (!m) return newTitle
  const title = String(newTitle ?? '').replace(PRICE_SUFFIX, '')
  return `${title}${m[0]}`
}

const optValue = (opt) => (opt && typeof opt === 'object' ? (opt.value ?? opt.label ?? '') : String(opt ?? ''))

/**
 * Removing option `idx` from `list`: the new options plus a cleaned default value, so a removed option is never
 * pre-selected (string default for radio/select, array for checkboxes).
 */
export function removeOptionUpdates(field, list, idx) {
  const options = (list || []).filter((_, i) => i !== idx)
  const removed = String(optValue((list || [])[idx]))
  const updates = { options }
  const dv = field?.defaultValue
  if (Array.isArray(dv)) {
    if (dv.map(String).includes(removed)) updates.defaultValue = dv.filter((v) => String(v) !== removed)
  } else if (dv !== undefined && dv !== null && dv !== '' && String(dv) === removed) {
    updates.defaultValue = ''
  }
  return updates
}
