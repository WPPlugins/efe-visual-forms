/**
 * Schema normalization between the builder's settings keys and the renderer (the reference builder) schema.
 *
 * The builder keeps its own settings keys (formBgColor, formWidth, labelColor, …) as the
 * source of truth. The storefront renderer is a port of the original generator and reads
 * the reference builder keys (backgroundColor, wrapperMaxWidth, labelTextColor, …). These functions
 * derive the the reference builder view. Mirror: includes/render/class-schema.php — keep both identical.
 */

import { applyFilters } from '../extensions/registry'

export const SCHEMA_VERSION = 2

// Extensions add their own type aliases with the `schema.fieldTypeAliases` filter.
const BASE_FIELD_TYPE_ALIASES = { select: 'dropdown', phone: 'tel', submit_button: 'submit' }
const fieldTypeAliases = () => applyFilters('schema.fieldTypeAliases', { ...BASE_FIELD_TYPE_ALIASES }) || BASE_FIELD_TYPE_ALIASES

const has = (obj, key) => obj && Object.prototype.hasOwnProperty.call(obj, key) && obj[key] !== undefined && obj[key] !== null && obj[key] !== ''

const toSides = (value) => {
  if (value && typeof value === 'object') return value
  const n = Number(value)
  if (!Number.isFinite(n)) return undefined
  return { top: n, right: n, bottom: n, left: n }
}

// Card shadow presets of the WP-only `formShadow` setting, exactly as the builder canvas prints them (App.jsx form container).
const FORM_SHADOWS = {
  none: 'none',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  default: '0 4px 6px -1px rgba(15, 23, 42, 0.05), 0 12px 28px -4px rgba(15, 23, 42, 0.10), 0 0 0 1px rgba(15, 23, 42, 0.05)',
}

/** WP settings → the reference builder settings. legacy-named keys already present pass through. */
export function toRenderSettings(settings = {}) {
  const s = settings || {}
  const out = { ...s }
  const map = (target, ...sources) => {
    for (const key of sources) {
      if (has(s, key)) {
        out[target] = s[key]
        return
      }
    }
  }

  map('backgroundColor', 'formBgColor', 'backgroundColor')
  map('backgroundImageSize', 'backgroundImageSize', 'bgSize')
  map('backgroundImagePosition', 'backgroundImagePosition', 'bgPosition')
  map('wrapperMaxWidth', 'formWidth', 'wrapperMaxWidth')
  if (has(s, 'formPadding')) out.formPadding = toSides(s.formPadding)
  map('formBorderRadius', 'formBorderRadius', 'borderRadius')
  map('labelTextColor', 'labelColor', 'labelTextColor')
  map('inputBackgroundColor', 'inputBgColor', 'inputBackgroundColor')
  map('placeholderTextColor', 'placeholderTextColor', 'placeholderColor')
  map('submitBackgroundColor', 'submitButtonBgColor', 'submitBackgroundColor')
  map('submitTextColor', 'submitButtonTextColor', 'submitTextColor')
  map('primaryColor', 'primaryColor', 'submitButtonBgColor')
  // The import stores a gradient submit button (buttonGradient) in submitButtonBgColor; the renderer uses
  // submitBackgroundColor/primaryColor as solid accents (slider, focus) — take the gradient's first colour there.
  for (const key of ['submitBackgroundColor', 'primaryColor']) {
    if (typeof out[key] === 'string' && out[key].includes('gradient')) {
      const m = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/.exec(out[key])
      if (m) out[key] = m[0]
    }
  }

  // The renderer prints formBoxShadow as CSS. Template import stores the original previewShadow object there; without a
  // value (and no the reference builder previewShadow) the canvas shows the formShadow preset (default: soft shadow).
  const fbs = s.formBoxShadow
  if (fbs && typeof fbs === 'object' && !Array.isArray(fbs)) {
    out.formBoxShadow = `${Number(fbs.offsetX) || 0}px ${Number(fbs.offsetY) || 0}px ${Number(fbs.blur) || 0}px ${fbs.color || 'transparent'}`
  } else if (!has(s, 'formBoxShadow') && !has(s, 'previewShadow')) {
    out.formBoxShadow = FORM_SHADOWS[s.formShadow] || FORM_SHADOWS.default
  }

  if (has(s, 'inputBorderWidth') || has(s, 'inputBorderRadius')) {
    out.inputSettings = {
      ...(s.inputSettings || {}),
      ...(has(s, 'inputBorderWidth') ? { borderWidth: s.inputBorderWidth } : {}),
      ...(has(s, 'inputBorderRadius') ? { borderRadius: s.inputBorderRadius } : {}),
    }
  }

  if (['headingH1Size', 'headingH2Size', 'headingH3Size', 'headingH4Size'].some((k) => has(s, k))) {
    out.headingFontSizes = {
      ...(s.headingFontSizes || {}),
      ...(has(s, 'headingH1Size') ? { h1: s.headingH1Size } : {}),
      ...(has(s, 'headingH2Size') ? { h2: s.headingH2Size } : {}),
      ...(has(s, 'headingH3Size') ? { h3: s.headingH3Size } : {}),
      ...(has(s, 'headingH4Size') ? { h4: s.headingH4Size } : {}),
    }
  }

  // Extensions map their own settings keys (`schema.settings` filter: (out, settings) → out).
  const filtered = applyFilters('schema.settings', out, s)
  if (filtered && typeof filtered === 'object') Object.assign(out, filtered)

  out.schemaVersion = SCHEMA_VERSION
  return out
}

const isPlainObject = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v)
const isNumeric = (v) => (typeof v === 'number' && Number.isFinite(v)) || (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v)))

/** Column keys: "col-0" → "column1"; the reference builder keys stay. */
function normalizeColumnKey(key) {
  const m = /^col-(\d+)$/.exec(key)
  return m ? `column${Number(m[1]) + 1}` : key
}

/** Flat the reference builder conditional logic from the legacy nested object (legacy object kept for older readers). */
function normalizeLogic(field) {
  const legacy = field.conditionalLogic
  if (field.enableConditionalLogic !== undefined || !legacy || typeof legacy !== 'object') return field
  return {
    ...field,
    enableConditionalLogic: Boolean(legacy.enabled),
    logicAction: legacy.action || 'show',
    logicMatch: legacy.match || 'all',
    logicConditions: (legacy.rules || []).map((r) => ({ field: r.fieldId || r.field || '', operator: r.operator || 'is', value: r.value ?? '' })),
  }
}

const isBlank = (v) => v === undefined || v === null || v === ''

// Trust badge ids/icons of the WP settings panel → the badge types the renderer has icons for (same as the canvas).
const BADGE_TYPES = { ssl: 'ssl', secure: 'ssl', shield: 'ssl', shipping: 'shipping', truck: 'shipping', support: 'support', headphone: 'support', guarantee: 'guarantee', badge: 'guarantee' }
const LEGACY_BADGE_LABELS = { secure: '256-Bit SSL', shipping: 'Fast Delivery', support: '24/7 Support', guarantee: '30-Day Guarantee' }

/** Older WP builder field shapes → the keys the the reference builder renderer reads. Existing the reference builder keys always win. */
function normalizeLegacyShape(f, keepName) {
  // The canvas shows label (falling back to name); the renderer prints name. Layouts that show the name themselves
  // keep it (keepName).
  if (!isBlank(f.label) && !keepName) f.name = f.label

  if (f.type === 'name' && (!f.subfields || typeof f.subfields !== 'object' || Array.isArray(f.subfields))) {
    f.subfields = {
      prefix: { isVisible: Boolean(f.showPrefix) },
      // Same labels/placeholders as the canvas (FormField.jsx case 'name').
      first: { isVisible: true, label: !f.firstNameLabel || f.firstNameLabel === 'First Name' ? 'First' : f.firstNameLabel, placeholder: f.firstNamePlaceholder || 'First Name' },
      middle: { isVisible: Boolean(f.showMiddle), label: f.middleNameLabel || 'Middle', placeholder: f.middleNamePlaceholder || 'M.I.' },
      last: { isVisible: true, label: !f.lastNameLabel || f.lastNameLabel === 'Last Name' ? 'Last' : f.lastNameLabel, placeholder: f.lastNamePlaceholder || 'Last Name' },
      suffix: { isVisible: Boolean(f.showSuffix), placeholder: 'Jr.' },
    }
  }

  if (f.type === 'address' && (!f.subfields || typeof f.subfields !== 'object' || Array.isArray(f.subfields))) {
    // Same labels/placeholders as the canvas (FormField.jsx case 'address').
    f.subfields = {
      street: { isVisible: true, label: f.streetLabel || 'Street Address', placeholder: f.streetPlaceholder || '123 Main St' },
      address2: { isVisible: f.showAddress2 !== false, label: f.street2Label || 'Address Line 2', placeholder: f.street2Placeholder || 'Apartment, suite, unit, etc.' },
      city: { isVisible: true, label: f.cityLabel || 'City', placeholder: 'City' },
      state: { isVisible: true, label: f.stateLabel || 'State / Province', placeholder: 'State / Province' },
      zip: { isVisible: true, label: f.zipLabel || 'Postal / Zip Code', placeholder: 'ZIP Code' },
      country: { isVisible: true, label: f.countryLabel || 'Country' },
    }
  }

  // Switch: older builders saved onValue/offValue/onColor/offColor/defaultState; the renderer reads the the reference builder keys.
  if (f.type === 'switch') {
    for (const [to, from] of [['switchOnValue', 'onValue'], ['switchOffValue', 'offValue'], ['switchOnColor', 'onColor'], ['switchOffColor', 'offColor']]) {
      if (isBlank(f[to]) && !isBlank(f[from])) f[to] = f[from]
    }
    if (isBlank(f.defaultValue) && f.defaultState === true) f.defaultValue = true
  }

  // Switch "on by default": the builder stores a boolean; the renderer compares defaultValue with 'true' / 'on' / the on-value.
  if (f.type === 'switch' && f.defaultValue === true) f.defaultValue = 'true'

  // Dropdown "Enable Multiple Selection": older builders saved multiSelect.
  if (f.type === 'dropdown' && (f.isMulti === undefined || f.isMulti === null) && Object.prototype.hasOwnProperty.call(f, 'multiSelect')) f.isMulti = Boolean(f.multiSelect)

  // Choice columns: older builders saved choiceColumns (1-4 or 'inline'); the canvas reads it before the the reference builder key.
  if ((f.type === 'checkbox' || f.type === 'radio') && !isBlank(f.choiceColumns)) {
    let cols = f.choiceColumns
    if (cols === 'inline') cols = Math.max(1, Array.isArray(f.options) ? f.options.length : 1)
    if (isNumeric(cols) && Math.trunc(Number(cols)) >= 1) f[f.type === 'checkbox' ? 'checkboxRowColumns' : 'radioRowColumns'] = Math.trunc(Number(cols))
  }

  // Column backgrounds: the builder's column editor saved columnSettings[col].bgColor/bgImage; the canvas lets them win.
  if (f.type === 'grid' && isPlainObject(f.columnSettings)) {
    const backgrounds = isPlainObject(f.columnBackgrounds) ? { ...f.columnBackgrounds } : {}
    for (const [key, cs] of Object.entries(f.columnSettings)) {
      if (!isPlainObject(cs)) continue
      const target = normalizeColumnKey(key)
      const bg = isPlainObject(backgrounds[target]) ? { ...backgrounds[target] } : isPlainObject(backgrounds[key]) ? { ...backgrounds[key] } : {}
      let changed = false
      for (const [from, to] of [['bgColor', 'backgroundColor'], ['bgImage', 'backgroundImageUrl'], ['bgSize', 'backgroundImageSize'], ['bgPosition', 'backgroundImagePosition']]) {
        if (!isBlank(cs[from])) {
          bg[to] = cs[from]
          changed = true
        }
      }
      if (changed) backgrounds[target] = bg
    }
    if (Object.keys(backgrounds).length > 0) f.columnBackgrounds = backgrounds
  }

  // Label colour: older builders saved labelColor per field; the canvas reads it after labelTextColor.
  if (isBlank(f.labelTextColor) && !isBlank(f.labelColor)) f.labelTextColor = f.labelColor
  // Label size / line height: the canvas sizes the label with labelFontSize / labelLineHeight (field.fontSize and
  // field.lineHeight style the input there). the reference builder ignores field.labelFontSize (its templates carry it unused), so
  // the renderer reads these WP-only keys, set here, before field.fontSize / field.lineHeight.
  if (isNumeric(f.labelFontSize)) f.wpvfbLabelFontSize = f.labelFontSize
  if (isNumeric(f.labelLineHeight)) f.wpvfbLabelLineHeight = f.labelLineHeight

  // Static content: older builders saved content* keys; the canvas reads them after the the reference builder keys.
  if (f.type === 'static-content') {
    for (const [to, from] of [['fontSize', 'contentFontSize'], ['textColor', 'contentColor'], ['textAlign', 'contentAlign'], ['fontFamily', 'contentFontFamily']]) {
      if (isBlank(f[to]) && !isBlank(f[from])) f[to] = f[from]
    }
    const ts = isPlainObject(f.textStyle) ? f.textStyle : {}
    const add = {}
    if (typeof ts.bold !== 'boolean' && (f.contentFontWeight === 'bold' || (isNumeric(f.contentFontWeight) && Number(f.contentFontWeight) >= 600))) add.bold = true
    if (typeof ts.italic !== 'boolean' && f.contentFontStyle === 'italic') add.italic = true
    if (typeof ts.underline !== 'boolean' && f.contentDecoration === 'underline') add.underline = true
    if (Object.keys(add).length > 0) f.textStyle = { ...ts, ...add }
  }

  // Utility fields: the WP settings panel used its own keys before it wrote the the reference builder ones.
  const fill = (pairs) => {
    for (const [to, from] of pairs) if (isBlank(f[to]) && !isBlank(f[from])) f[to] = f[from]
  }
  if (f.type === 'promo-banner') {
    fill([['bannerMessage', 'bannerTitle'], ['backgroundColor', 'bannerBgColor'], ['textColor', 'bannerTextColor']])
    if ((f.allowClose === undefined || f.allowClose === null) && f.dismissible !== undefined && f.dismissible !== null) f.allowClose = f.dismissible !== false
  }
  if (f.type === 'trust-badges') {
    fill([['badgeColor', 'iconColor']])
    const useOld = !(Array.isArray(f.trustBadges) && f.trustBadges.length > 0) && Array.isArray(f.badges) && f.badges.length > 0
    const source = useOld ? f.badges : f.trustBadges
    if (Array.isArray(source) && (useOld || source.some((b) => isPlainObject(b) && b.enabled === false))) {
      f.trustBadges = source
        .filter((b) => !(isPlainObject(b) && b.enabled === false))
        .map((b) => {
          if (typeof b === 'string') return { type: Object.prototype.hasOwnProperty.call(BADGE_TYPES, b) ? BADGE_TYPES[b] : b, label: Object.prototype.hasOwnProperty.call(LEGACY_BADGE_LABELS, b) ? LEGACY_BADGE_LABELS[b] : b }
          if (!isPlainObject(b)) return b
          const type = [b.type, b.id, b.icon].map((k) => (typeof k === 'string' && Object.prototype.hasOwnProperty.call(BADGE_TYPES, k) ? BADGE_TYPES[k] : undefined)).find(Boolean) || b.type || b.id || b.icon
          return { ...b, type }
        })
    }
  }
  if (f.type === 'countdown-banner') {
    fill([['countdownText', 'countdownTitle'], ['backgroundColor', 'timerBgColor'], ['expiryText', 'expiryMessage']])
    if (f.expiryAction === 'show_message') f.expiryAction = 'text'
    if (f.expiryAction === 'hide_form') f.expiryAction = 'hide'
    // targetDate (end date) → seconds left at render time. 0 would fall back to the renderer's 300 s, so an ended
    // countdown gets 1 (the storefront script shows the expiry text after one second; below 1 it throws).
    if (isBlank(f.countdownTime) && typeof f.targetDate === 'string' && f.targetDate !== '') {
      const t = new Date(f.targetDate).getTime()
      if (!Number.isNaN(t)) {
        const left = Math.floor((t - Date.now()) / 1000)
        f.countdownTime = left > 0 ? left : 1
      }
    }
  }
  if (f.type === 'section') fill([['headingFormat', 'headingLevel']])

  // The builder canvas reads numbers above 3 as pixels; the renderer would emit a unitless multiplier.
  if (f.type === 'static-content' && typeof f.lineHeight === 'number' && f.lineHeight > 3) f.lineHeight = `${f.lineHeight}px`
  // Without its own value the canvas uses contentLineHeight (px) or the browser default; the renderer would fall
  // back to the global input line-height printed without a unit (20 → 20× the font size).
  if (f.type === 'static-content' && isBlank(f.lineHeight)) f.lineHeight = typeof f.contentLineHeight === 'number' ? `${f.contentLineHeight}px` : 'normal'
  // Extensions normalize their own field types (`schema.field` filter: (field) → field; the field is a copy).
  return applyFilters('schema.field', f) || f
}

/** One field in the renderer schema. `keepName`: the layout shows the field name itself (see normalizeLegacyShape). */
export function normalizeField(field, keepName = false) {
  if (!field || typeof field !== 'object') return field
  let f = { ...field }
  const aliases = fieldTypeAliases()
  if (aliases[f.type]) f.type = aliases[f.type]
  f = normalizeLegacyShape(f, keepName)
  f = normalizeLogic(f)
  if (f.columns && typeof f.columns === 'object' && !Array.isArray(f.columns)) {
    const cols = {}
    for (const [key, list] of Object.entries(f.columns)) {
      cols[normalizeColumnKey(key)] = Array.isArray(list) ? list.map((x) => normalizeField(x, keepName)) : list
    }
    f.columns = cols
  }
  if (Array.isArray(f.subfields)) f.subfields = f.subfields.map((x) => normalizeField(x, keepName))
  return f
}

export function toRenderForm({ fields = [], settings = {} } = {}) {
  const keepName = Boolean(applyFilters('schema.keepFieldNames', false, settings || {}))
  const form = {
    fields: (fields || []).map((x) => normalizeField(x, keepName)),
    settings: toRenderSettings(settings),
  }
  // Extensions adjust the whole form (`schema.form` filter: (form, savedSettings) → form).
  return applyFilters('schema.form', form, settings || {}) || form
}
