/**
 * Canvas style resolution — the single source for how the builder canvas styles a field.
 *
 * The storefront (includes/render/**, a port of the original embed generator) reads the saved WP settings through
 * WPVFB_Schema::to_render_settings() → WPVFB_FP_Settings::resolve() and each field through normalizeField().
 * The canvas does exactly the same here (toRenderSettings/normalizeField are the JS mirrors), then applies the
 * renderer's per-field fallback order: field.* → global settings (inputSettings, label/description/heading
 * settings, colours) → defaults. Keep the fallbacks in sync with the PHP renderer, not with older canvas code.
 */
import { toRenderSettings, normalizeField } from './normalizeSchema'
import { getFieldType } from '../extensions/registry'

// JS `a || b || c` and `a ?? b`.
export const or = (...vals) => {
  for (const v of vals) if (v) return v
  return vals[vals.length - 1]
}
const nullish = (v) => v === undefined || v === null
const get = (obj, path) => path.split('.').reduce((o, k) => (o === undefined || o === null ? undefined : o[k]), obj)
const px = (v) => (typeof v === 'number' ? `${v}px` : v)

const cache = new WeakMap()

/** Port of WPVFB_FP_Settings::resolve(to_render_settings($settings)). Memoized per settings object. */
export function resolveGlobalSettings(settings) {
  const key = settings && typeof settings === 'object' ? settings : {}
  if (cache.has(key)) return cache.get(key)
  const s = toRenderSettings(key)
  const g = (p) => get(s, p)
  const gs = {
    inheritThemeStyle: g('inheritThemeStyle') === true || g('typography.inheritThemeStyle') === true,
    fontFamily: or(g('fontFamily'), 'Arial'),
    fontSize: or(g('fontSize'), 14),
    lineHeight: or(g('lineHeight'), 20),
    letterSpacing: or(g('letterSpacing'), 0),
    primaryTextColor: or(g('primaryTextColor'), '#000000'),
    labelPlacement: or(g('labelPlacement'), 'top'),
    descriptionPlacement: or(g('descriptionPlacement'), 'below'),
    wrapperMaxWidth: or(g('wrapperMaxWidth'), 800),
    wrapperMaxHeight: or(g('wrapperMaxHeight'), g('formMaxHeight'), 'auto'),
    backgroundColor: or(g('backgroundColor'), g('globalColorScheme.backgroundColor'), '#FFFFFF'),
    backgroundGradient: or(g('backgroundGradient'), g('colors.backgroundGradient'), ''),
    backgroundImageUrl: or(g('backgroundImageUrl'), ''),
    backgroundImageSize: or(g('backgroundImageSize'), 'cover'),
    backgroundImagePosition: or(g('backgroundImagePosition'), 'center'),
    backgroundImageRepeat: or(g('backgroundImageRepeat'), 'no-repeat'),
    descriptionColor: or(g('descriptionColor'), g('globalColorScheme.descriptionColor'), '#9CA3AF'),
    // WPVFB_FP_Settings::resolve() has no descriptionFontSize: the published form ignores the theme setting (the
    // builder's default 13px included), so the canvas does too. Field-level descriptionFontSize still applies.
    descriptionFontSize: undefined,
    inputBorderColor: or(g('inputBorderColor'), g('globalColorScheme.inputBorderColor'), '#D1D5DB'),
    hoverBorderColor: or(g('hoverBorderColor'), g('globalColorScheme.hoverBorderColor'), '#6B7280'),
    focusBorderColor: or(g('focusBorderColor'), g('globalColorScheme.focusBorderColor'), '#3B82F6'),
    inputBackgroundColor: or(g('inputBackgroundColor'), g('globalColorScheme.inputBackgroundColor'), '#F9FAFB'),
    placeholderTextColor: or(g('placeholderTextColor'), g('globalColorScheme.placeholderTextColor'), '#9CA3AF'),
    inputTextColor: or(g('inputTextColor'), g('globalColorScheme.inputTextColor'), '#000000'),
    labelTextColor: or(g('labelTextColor'), g('globalColorScheme.labelTextColor'), '#000000'),
    selectedValueColor: or(g('selectedValueColor'), g('globalColorScheme.selectedValueColor'), '#2563EB'),
    checkboxSelectedColor: or(g('checkboxSelectedColor'), g('globalColorScheme.checkboxSelectedColor'), '#2563EB'),
    checkboxUnselectedColor: or(g('checkboxUnselectedColor'), g('globalColorScheme.checkboxUnselectedColor'), '#D1D5DB'),
    inputSettings: {
      ...(s.inputSettings || {}),
      borderWidth: or(g('inputSettings.borderWidth'), 1),
      borderRadius: or(g('inputSettings.borderRadius'), 4),
    },
    headingFontSizes: or(g('headingFontSizes'), { h1: 32, h2: 28, h3: 24, h4: 20 }),
    headingLineHeight: or(g('headingLineHeight'), g('lineHeight'), 20),
    headingLetterSpacing: or(g('headingLetterSpacing'), g('letterSpacing'), 0),
    formPadding: or(g('formPadding'), { top: 24, right: 8, bottom: 8, left: 8 }),
    primaryColor: or(g('colors.primaryColor'), g('primaryColor'), g('globalColorScheme.primaryColor'), g('globalColorScheme.primaryButtonBackground'), g('submitBackgroundColor'), '#2563EB'),
    submitTextColor: or(g('submitTextColor'), g('globalColorScheme.submitTextColor'), '#FFFFFF'),
    submitBackgroundColor: or(g('submitBackgroundColor'), g('globalColorScheme.submitBackgroundColor'), '#007bff'),
    globalColorScheme: or(g('globalColorScheme'), {}),
    labelFontSize: or(g('labelFontSize'), 14),
    labelFontWeight: or(g('labelFontWeight'), 500),
    labelLineHeight: or(g('labelLineHeight'), 20),
    requiredAsteriskColor: g('requiredAsteriskColor'),
    previewShadow: g('previewShadow'),
    formBorderRadius: or(g('formBorderRadius'), 0),
    formBorderWidth: or(g('formBorderWidth'), 0),
    formBorderColor: or(g('formBorderColor'), g('globalColorScheme.inputBorderColor')),
    formBoxShadow: g('formBoxShadow'),
  }
  cache.set(key, gs)
  return gs
}

/** The field exactly as the storefront renderer sees it. */
export const toRendererField = (field) => normalizeField(field)

// the reference builder default placeholders per type (renderer + DPA).
const PLACEHOLDERS = {
  text: 'Enter text', textarea: 'Enter text', password: 'Enter password', email: 'Enter email address',
  tel: 'Enter phone number', phone: 'Enter phone number', url: 'http://', number: 'Enter a number',
  select: 'Please select', dropdown: 'Please select',
}
export const defaultPlaceholder = (type) => PLACEHOLDERS[type] || 'Enter text'
export const placeholderColor = (fp, gs) => or(fp.placeholderTextColor, gs.placeholderTextColor, '#9CA3AF')

/** Outer field box: margin (bottom 15 only when the margin object lacks it), like inputs_margin_style. */
export function fieldMargin(fp) {
  const m = fp.margin && typeof fp.margin === 'object' ? fp.margin : { top: 0, right: 0, bottom: 0, left: 0 }
  const n = (v) => (nullish(v) || v === '' ? 0 : v)
  return `${n(m.top)}px ${n(m.right)}px ${m.bottom === undefined ? 15 : n(m.bottom)}px ${n(m.left)}px`
}

/** Label: visible?, text, and the inline style of the storefront <label>. */
export function labelStyle(fp, gs, { textColorFallback } = {}) {
  const isCaptcha = fp.type === 'captcha'
  const isHtml = fp.type === 'html'
  const visible = gs.labelPlacement !== 'none' && fp.labelVisibility !== 'hidden' && !(isCaptcha && fp.captchaType === 'v3')
  const left = gs.labelPlacement === 'left'
  // Same order as the storefront: the WP label keys (copied by normalizeField into wpvfbLabel*), then the the reference builder
  // field.fontSize / field.lineHeight (label size in the reference builder), then the theme label settings.
  const fsField = !nullish(fp.wpvfbLabelFontSize) ? fp.wpvfbLabelFontSize : fp.fontSize
  const lhField = !nullish(fp.wpvfbLabelLineHeight) ? fp.wpvfbLabelLineHeight : fp.lineHeight
  const lhValue = (isCaptcha || isHtml)
    ? or(gs.labelLineHeight, gs.lineHeight)
    : (!nullish(lhField) && fp.type !== 'static-content' ? lhField : or(gs.labelLineHeight, gs.lineHeight, 1.5))
  const lm = fp.labelMargin || {}
  return {
    visible,
    left,
    style: {
      color: or(fp.labelTextColor, gs.labelTextColor, textColorFallback || gs.primaryTextColor),
      fontSize: (isCaptcha || isHtml) ? `${gs.fontSize}px` : px(!nullish(fsField) ? fsField : or(gs.labelFontSize, 15)),
      fontWeight: (isCaptcha || isHtml) ? 500 : (fp.labelFontWeight !== undefined ? fp.labelFontWeight : or(gs.labelFontWeight, 600)),
      fontStyle: (isCaptcha || isHtml) ? 'normal' : or(fp.labelFontStyle, 'normal'),
      lineHeight: px(lhValue),
      letterSpacing: `${gs.letterSpacing}px`,
      width: left ? 130 : 'auto',
      minWidth: left ? 130 : 'auto',
      maxWidth: left ? 130 : 'none',
      textAlign: (isCaptcha || isHtml) ? 'left' : or(fp.labelAlignment, 'left'),
      textDecoration: fp.labelUnderline ? 'underline' : undefined,
      overflowWrap: 'break-word',
      whiteSpace: 'normal',
      display: 'block',
      marginTop: isCaptcha ? 0 : or(lm.top, 0),
      marginRight: isCaptcha ? 0 : or(lm.right, 0),
      marginBottom: isCaptcha ? 4 : (lm.bottom !== undefined ? lm.bottom : 10),
      marginLeft: isCaptcha ? 0 : or(lm.left, 0),
      ...(fp.labelFontFamily ? { fontFamily: `${fontStackCss(fp.labelFontFamily)}, sans-serif` } : {}),
    },
  }
}

/** Field name as printed (trailing "*" stripped: the asterisk is drawn from `required`). */
export const labelText = (fp, fallback = 'Unnamed Field') => String(or(fp.name, fp.label, fallback)).replace(/\s*\*+\s*$/, '')

// Storefront: only render_text_field (text, password, unknown types), render_textarea_field and render_email_field
// call required_asterisk(), which reads field.requiredAsteriskColor; the theme-level setting is not part of the
// resolved settings, and every other renderer prints a fixed #ef4444. The canvas follows exactly that.
const ASTERISK_COLOR_TYPES = ['text', 'password', 'textarea', 'email']
const KNOWN_TYPES = ['tel', 'phone', 'url', 'number', 'select', 'dropdown', 'checkbox', 'radio', 'switch', 'date', 'time', 'name', 'address', 'captcha', 'consent', 'hidden', 'section', 'html', 'static-content', 'image', 'grid', 'submit', 'promo-banner', 'trust-badges', 'faq-accordion', 'countdown-banner']
// eslint-disable-next-line no-unused-vars
export const asteriskColor = (fp, gs) => (ASTERISK_COLOR_TYPES.includes(fp.type) || (!KNOWN_TYPES.includes(fp.type) && !getFieldType(fp.type)) ? or(fp.requiredAsteriskColor, '#ef4444') : '#ef4444')

/** Description <p>: placement and inline style (inputs_desc_full / misc_desc_p). */
export function descriptionStyle(fp, gs) {
  const lh = !nullish(fp.descriptionLineHeight) ? fp.descriptionLineHeight : or(gs.lineHeight, 20)
  const above = gs.descriptionPlacement === 'above'
  return {
    placement: gs.descriptionPlacement,
    style: {
      color: or(fp.descriptionColor, gs.descriptionColor, '#9CA3AF'),
      fontSize: px(!nullish(fp.descriptionFontSize) ? fp.descriptionFontSize : or(gs.descriptionFontSize, gs.fontSize, 14)),
      lineHeight: px(lh),
      fontWeight: fp.descriptionFontWeight !== undefined ? fp.descriptionFontWeight : 400,
      fontStyle: or(fp.descriptionFontStyle, 'normal'),
      letterSpacing: `${gs.letterSpacing}px`,
      margin: above ? '0 0 4px 0' : '4px 0 0 0',
      padding: 0,
      ...(fp.descriptionFontFamily ? { fontFamily: `${fontStackCss(fp.descriptionFontFamily)}, sans-serif` } : {}),
    },
  }
}

/**
 * The description <p> as each storefront renderer prints it. Text-like fields use the description font settings
 * (descriptionStyle); the others print the theme font size with the label line height and their own gap:
 * choice_simple_desc (checkbox, switch) and inputs_desc_simple (address) 8px, datetime_description (date, time, name,
 * html) 4px, radio 14px with 4px, url above and email below the short one. Registered field types pick one with
 * `descriptionStyle: { gap, fontSize }`.
 */
export function fieldDescriptionStyle(fp, gs) {
  const base = descriptionStyle(fp, gs)
  const above = base.placement === 'above'
  const short = (gap, size) => ({
    ...base,
    style: {
      color: base.style.color,
      fontSize: size || `${gs.fontSize}px`,
      lineHeight: `${or(gs.labelLineHeight, gs.lineHeight)}px`,
      letterSpacing: `${gs.letterSpacing}px`,
      margin: above ? `0 0 ${gap}px 0` : `${gap}px 0 0 0`,
      padding: 0,
    },
  })
  const registered = getFieldType(fp.type)
  if (registered && registered.descriptionStyle) return short(registered.descriptionStyle.gap ?? 4, registered.descriptionStyle.fontSize)
  switch (fp.type) {
    case 'checkbox': case 'switch': case 'address':
      return short(8)
    case 'date': case 'time': case 'name': case 'html':
      return short(4)
    case 'radio':
      return short(4, '14px')
    case 'url': return above ? short(8) : base
    case 'email': return above ? { ...base, style: { ...base.style, margin: '0 0 8px 0' } } : short(4)
    default: return base
  }
}

const padSide = (fp, side, fallback) => {
  const v = fp.padding && typeof fp.padding === 'object' ? fp.padding[side] : undefined
  return fp.padding && v !== undefined && Number(v) > 0 ? v : fallback
}

/**
 * Text-like controls (text/password/email/url/number/tel/textarea/date/time/dropdown): border, background, radius,
 * colours, font and padding exactly as the storefront input.
 */
export function inputStyle(fp, gs, { iconLeft = false, iconRight = false } = {}) {
  const type = fp.type
  const isSelect = type === 'dropdown' || type === 'select'
  const isEmail = type === 'email'
  const inside = isEmail && (fp.buttonPlacement === 'inside' || fp.inlineSubmitArrow === true)
  const fieldRadius = fp.borderRadius !== undefined && !isSelect && type !== 'tel'
  const radius = fieldRadius ? fp.borderRadius : or(gs.inputSettings.borderRadius, 4)
  let padding
  if (isSelect || type === 'tel' || type === 'number' || type === 'url') {
    padding = iconLeft ? '8px 8px 8px 32px' : iconRight ? '8px 32px 8px 8px' : '8px'
  } else {
    const isx = inside
    const t = isEmail ? padSide(fp, 'top', isx ? 12 : 8) : padSide(fp, 'top', or(gs.inputSettings.paddingTop, 8))
    const b = isEmail ? padSide(fp, 'bottom', isx ? 12 : 8) : padSide(fp, 'bottom', or(gs.inputSettings.paddingBottom, 8))
    const l = iconLeft ? 40 : isEmail ? padSide(fp, 'left', isx ? 16 : 12) : padSide(fp, 'left', or(gs.inputSettings.paddingLeft, 12))
    const r = isx ? 46 : iconRight ? 40 : isEmail ? padSide(fp, 'right', 12) : padSide(fp, 'right', or(gs.inputSettings.paddingRight, 12))
    padding = `${t}px ${r}px ${b}px ${l}px`
  }
  const lineHeight = fp.lineHeight && !isSelect && type !== 'tel' ? `${fp.lineHeight}px` : `${or(gs.lineHeight, 20)}px`
  return {
    backgroundColor: or(fp.inputBackgroundColor, gs.inputBackgroundColor, '#F9FAFB'),
    borderColor: or(fp.inputBorderColor, gs.inputBorderColor, '#D1D5DB'),
    borderWidth: `${or(gs.inputSettings.borderWidth, 1)}px`,
    borderStyle: 'solid',
    borderRadius: `${radius}px`,
    color: or(fp.textColor, gs.inputTextColor, gs.primaryTextColor, '#000000'),
    fontSize: `${gs.fontSize}px`,
    lineHeight,
    letterSpacing: `${gs.letterSpacing}px`,
    padding,
    width: or(fp.width && !/^100(\.0+)?%$/.test(String(fp.width)) ? fp.width : '', '100%'),
    boxSizing: 'border-box',
    outline: 'none',
    boxShadow: 'none',
    // wp-admin's forms.css gives inputs/selects a min-height and a custom select arrow; the storefront has neither.
    minHeight: 0,
    margin: 0,
    ...(isSelect ? { appearance: 'auto', WebkitAppearance: 'menulist', backgroundImage: 'none', maxWidth: 'none' } : {}),
    fontFamily: isEmail && fp.fontFamily ? fontStackCss(fp.fontFamily) : 'inherit',
    ...(isEmail && fp.fontFamily ? { '--wpvfb-font': fontStackCss(fp.fontFamily) } : {}),
    // The storefront textarea is a flex item (blockified): no inline descender gap below it.
    ...(type === 'textarea' ? { height: `${or(fp.textareaHeight, 100)}px`, resize: 'none', display: 'block' } : {}),
  }
}

export const hoverBorder = (fp, gs) => or(fp.hoverBorderColor, gs.hoverBorderColor, '#6B7280')
export const focusBorder = (fp, gs) => or(fp.focusBorderColor, gs.focusBorderColor, '#3B82F6')

/** Submit button (render_submit_button, non-theme branch). */
export function submitStyle(fp, gs) {
  const lower = (v) => (typeof v === 'string' ? v.toLowerCase() : v)
  const isDefaultBlue = fp.backgroundColor === '#007bff' || fp.submitBackgroundColor === '#007bff'
  const isDefaultWhite = lower(fp.textColor) === '#ffffff' || lower(fp.submitTextColor) === '#ffffff'
  const gBg = or(gs.submitBackgroundColor, gs.globalColorScheme?.submitBackgroundColor)
  const gText = or(gs.submitTextColor, gs.globalColorScheme?.submitTextColor)
  const bg = isDefaultBlue && gBg ? gBg : or(fp.backgroundColor, fp.submitBackgroundColor, gBg, '#007bff')
  const color = isDefaultWhite && isDefaultBlue && gText ? gText : or(fp.textColor, fp.submitTextColor, gText, '#FFFFFF')
  const alignment = or(fp.submitButtonAlignment, 'full')
  const full = alignment === 'full'
  const m = fp.margin && typeof fp.margin === 'object' ? fp.margin : { top: 0, right: 0, bottom: 0, left: 0 }
  const noMargin = Boolean(fp.noMarginForOuterDiv)
  const sidePos = (k) => m[k] !== undefined && Number(m[k]) > 0
  const customSide = !noMargin && (sidePos('left') || sidePos('right'))
  const zeroSides = (full && !customSide) || noMargin
  const mb = m.bottom
  const marginBottom = customSide ? (mb !== undefined ? mb : 0) : full ? 0 : (mb !== undefined && Number(mb) !== 15 ? mb : 0)
  const hasGradient = Boolean(fp.buttonGradient) || (typeof fp.backgroundColor === 'string' && fp.backgroundColor.includes('gradient'))
  const sbw = fp.submitButtonWidth
  const fixedWidth = sbw !== undefined && sbw !== null && Number(sbw) !== 0 && !full
  return {
    alignment,
    wrapperMargin: `${or(m.top, 0)}px ${zeroSides ? 0 : or(m.right, 0)}px ${marginBottom}px ${zeroSides ? 0 : or(m.left, 0)}px`,
    justify: alignment === 'left' ? 'flex-start' : alignment === 'center' ? 'center' : alignment === 'right' ? 'flex-end' : undefined,
    text: or(fp.buttonText, fp.label, fp.name, 'Submit'),
    button: {
      color,
      ...(hasGradient ? { background: String(or(fp.buttonGradient, fp.backgroundColor)) } : { backgroundColor: bg }),
      ...(fp.boxShadow ? { boxShadow: fp.boxShadow } : {}),
      border: 'none',
      fontSize: `${or(fp.fontSize, gs.fontSize, 14)}px`,
      fontWeight: fp.labelFontWeight !== undefined ? fp.labelFontWeight : 'normal',
      fontStyle: or(fp.labelFontStyle, 'normal'),
      borderRadius: `${fp.fieldBorderRadius !== undefined ? fp.fieldBorderRadius : or(gs.inputSettings.borderRadius, 4)}px`,
      padding: `${padSide(fp, 'top', 10)}px ${padSide(fp, 'right', 20)}px ${padSide(fp, 'bottom', 10)}px ${padSide(fp, 'left', 20)}px`,
      lineHeight: 1.5,
      whiteSpace: 'nowrap',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      boxSizing: 'border-box',
      // render_submit_button prints no letter-spacing (field.letterSpacing is not read by the site): inherited.
      width: full ? '100%' : fixedWidth ? `${sbw}px` : undefined,
    },
  }
}

/** Static content block (render_static_content_field, text branch). */
export function staticContentStyle(fp, gs) {
  const hexToRgba = (hex, opacity) => {
    if (!hex || hex === 'transparent') return 'transparent'
    const s = String(hex)
    const p = (x) => parseInt(x, 16)
    return `rgba(${p(s.slice(1, 3))}, ${p(s.slice(3, 5))}, ${p(s.slice(5, 7))}, ${Number(opacity) / 100})`
  }
  const textColor = or(fp.staticTextColor, fp.textColor, gs.inputTextColor, gs.primaryTextColor, '#000000')
  const bgColor = or(fp.staticBackgroundColor, fp.backgroundColor, 'transparent')
  const bgOpacity = fp.backgroundOpacity !== undefined ? fp.backgroundOpacity : 100
  const finalBg = bgColor === 'transparent' ? 'transparent' : /^#[0-9a-f]{6}$/i.test(bgColor) ? hexToRgba(bgColor, bgOpacity) : bgColor
  const finalColor = bgColor === '#3B82F6' && !fp.staticTextColor && !fp.textColor ? '#FFFFFF' : textColor
  const ct = fp.contentType
  const isHeading = ['heading', 'heading1', 'heading2', 'heading3', 'heading4'].includes(ct)
  const defSize = ct === 'heading' || ct === 'heading1' ? 28 : ct === 'heading2' ? 24 : ct === 'heading3' ? 20 : ct === 'heading4' ? 18 : 14
  const fontSize = or(fp.fontSize, isHeading ? defSize : or(gs.fontSize, 14))
  const lineHeight = or(fp.lineHeight, gs.lineHeight, 20)
  const ts = or(fp.textStyle, { bold: false, italic: false, underline: false })
  const content = fp.content
  const boldInHtml = typeof content === 'string' && (content.includes('<strong>') || content.includes('<b>'))
  const fontWeight = !nullish(fp.labelFontWeight) ? fp.labelFontWeight : or(fp.fontWeight, boldInHtml ? 'normal' : ts.bold ? 'bold' : 'normal')
  const c = String(or(ct, '')).toLowerCase().replace(/[_-]/g, '')
  let tag = 'p'
  if (['heading', 'heading1', 'h1'].includes(c)) tag = 'h1'
  else if (['heading2', 'h2'].includes(c)) tag = 'h2'
  else if (['heading3', 'h3'].includes(c)) tag = 'h3'
  else if (['heading4', 'h4'].includes(c)) tag = 'h4'
  else if (['heading5', 'h5'].includes(c)) tag = 'h5'
  else if (['heading6', 'h6'].includes(c)) tag = 'h6'
  else if (ct === 'list-item') tag = 'li'
  const ff = fp.fontFamily
  const ffCustom = ff && ff !== 'Arial' && ff !== 'inherit'
  const effectiveFont = String(ffCustom ? ff : or(gs.fontFamily, 'Arial')).replace(/^['"]|['"]$/g, '')
  const p = fp.padding && typeof fp.padding === 'object' ? fp.padding : {}
  const m = fp.margin && typeof fp.margin === 'object' ? fp.margin : { top: 0, right: 0, bottom: 0, left: 0 }
  const textAlign = or(fp.textAlign, 'left')
  const br = fp.borderRadius
  const isPill = ct === 'badge' || (br !== undefined && typeof br !== 'object' && Number(br) >= 20 && fp.backgroundColor && fp.backgroundColor !== 'transparent')
  // The published form prints the content inside a <p>/<hN>: the browser moves block elements (div, p, lists,
  // tables…) out of it, so they no longer inherit the text style. Mirror that for block-only content.
  const blockContent = typeof content === 'string' && /^\s*<(div|p|ul|ol|table|section|blockquote|h[1-6]|figure|form|hr)[\s>]/i.test(content)
  return {
    tag,
    blockContent,
    isPill,
    isListItem: ct === 'list-item',
    outer: {
      margin: `${or(m.top, 0)}px ${or(m.right, 0)}px ${m.bottom !== undefined ? m.bottom : 15}px ${or(m.left, 0)}px`,
      flexShrink: 0,
      ...(isPill ? { display: 'flex', justifyContent: textAlign === 'center' ? 'center' : textAlign === 'right' ? 'flex-end' : 'flex-start', width: '100%' } : {}),
    },
    box: {
      padding: `${or(p.top, 0)}px ${or(p.right, 0)}px ${or(p.bottom, 0)}px ${or(p.left, 0)}px`,
      backgroundColor: finalBg,
      ...(fp.borderRadius ? { borderRadius: `${fp.borderRadius}px` } : {}),
      ...(fp.borderWidth ? { border: `${fp.borderWidth}px solid ${or(fp.borderColor, 'transparent')}` } : {}),
      ...(isPill ? { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 'max-content' } : {}),
      ...(fp.maxWidth ? { maxWidth: px(fp.maxWidth) } : {}),
    },
    text: {
      color: finalColor,
      fontSize: `${fontSize}px`,
      lineHeight: typeof lineHeight === 'number' ? (ct === 'list-item' && lineHeight > 2 ? `${lineHeight}px` : lineHeight) : lineHeight,
      fontWeight,
      fontStyle: ts.italic ? 'italic' : 'normal',
      textDecoration: ts.underline ? 'underline' : 'none',
      textAlign,
      letterSpacing: !nullish(fp.letterSpacing) ? `${fp.letterSpacing}px` : 'normal',
      margin: 0,
      padding: 0,
      // contentEditable turns on overflow-wrap:break-word in Chrome; the published text never breaks inside words.
      overflowWrap: 'normal',
      lineBreak: 'auto',
      fontFamily: fontStackCss(effectiveFont),
      ...(ffCustom ? { '--wpvfb-font': fontStackCss(effectiveFont) } : {}),
    },
    customFont: Boolean(ffCustom),
    listIcon: {
      className: or(fp.listIcon, 'fas fa-circle'),
      position: or(fp.listIconPosition, 'left'),
      style: {
        color: or(fp.listIconColor, fp.textColor, finalColor, '#6B7280'),
        fontSize: !nullish(fp.listIconSize) ? `${fp.listIconSize}px` : `${Math.round(Number(fontSize) * 0.8)}px`,
        flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
      },
    },
  }
}

/** Section heading (render_section_field): headingFontSizes[hN], weight 400, headingLineHeight/LetterSpacing. */
export function sectionStyle(fp, gs) {
  const tags = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div']
  const tag = tags.includes(fp.headingFormat) ? fp.headingFormat : tags.includes(fp.headingLevel) ? fp.headingLevel : 'h3'
  const size = !nullish(fp.fontSize) ? fp.fontSize : or(gs.headingFontSizes?.[tag], gs.fontSize)
  const lh = !nullish(fp.lineHeight) ? fp.lineHeight : or(gs.headingLineHeight, gs.lineHeight, 1.5)
  return {
    tag,
    wrapper: { marginBottom: 16, width: fp.width && !/^100(\.0+)?%$/.test(String(fp.width)) ? fp.width : '100%' },
    heading: {
      color: or(fp.labelTextColor, gs.labelTextColor, gs.primaryTextColor),
      fontFamily: `${fontStackCss(or(fp.fontFamily, gs.fontFamily))}, sans-serif`,
      fontSize: `${size}px`,
      lineHeight: px(lh),
      letterSpacing: `${or(gs.headingLetterSpacing, gs.letterSpacing)}px`,
      fontWeight: fp.labelFontWeight !== undefined ? fp.labelFontWeight : 400,
      fontStyle: or(fp.labelFontStyle, 'normal'),
      textAlign: fp.labelAlignment || undefined,
      ...(fp.fontFamily ? { '--wpvfb-font': fontStackCss(fp.fontFamily) } : {}),
      margin: 0,
    },
    divider: { borderTop: '1px solid #D1D5DB', marginTop: 8, marginBottom: 8, display: 'block', width: '100%' },
    description: {
      color: or(fp.descriptionColor, gs.descriptionColor, '#9CA3AF'),
      fontSize: `${gs.fontSize}px`, lineHeight: `${gs.lineHeight}px`, letterSpacing: `${gs.letterSpacing}px`,
    },
  }
}

/** Bundled image paths ("/images/…") point at the plugin's dist/ folder, like on the published form. */
export function pluginAssetUrl(src) {
  if (typeof src !== 'string' || !src.startsWith('/images/')) return src
  const base = typeof window !== 'undefined' && window.wpvfbSettings && window.wpvfbSettings.pluginUrl
  return base ? `${String(base).replace(/\/$/, '')}/dist${src}` : src
}

/** Form card (the storefront .wpvfb-form wrapper). */
export function cardStyle(gs, previewMode = 'desktop') {
  const fp = gs.formPadding && typeof gs.formPadding === 'object' ? gs.formPadding : { top: gs.formPadding, right: gs.formPadding, bottom: gs.formPadding, left: gs.formPadding }
  const n = (v) => (nullish(v) || v === '' ? 0 : Number(v) || 0)
  // the original builder caps the side padding at 24px on mobile; the published form does not, and the canvas follows
  // the published form so the phone preview is exact.
  const cap = (v) => n(v)
  let shadow = 'none'
  if (gs.formBoxShadow) shadow = gs.formBoxShadow
  else if (gs.previewShadow && typeof gs.previewShadow === 'object') {
    const ps = gs.previewShadow
    shadow = `${or(ps.offsetX, 0)}px ${or(ps.offsetY, 0)}px ${or(ps.blur, 0)}px ${or(ps.color, 'transparent')}`
  }
  const bw = gs.formBorderWidth
  const maxH = gs.wrapperMaxHeight
  const hasMaxH = maxH && maxH !== 'auto' && maxH !== 'none'
  const bgImage = gs.backgroundImageUrl ? `url("${pluginAssetUrl(gs.backgroundImageUrl)}")` : gs.backgroundGradient || undefined
  return {
    backgroundColor: gs.backgroundColor,
    ...(bgImage ? { backgroundImage: bgImage } : {}),
    backgroundSize: gs.backgroundImageSize,
    backgroundPosition: gs.backgroundImagePosition,
    backgroundRepeat: gs.backgroundImageRepeat,
    padding: `${n(fp.top)}px ${cap(fp.right)}px ${n(fp.bottom)}px ${cap(fp.left)}px`,
    boxShadow: shadow,
    ...(bw && Number(bw) > 0 ? { border: `${bw}px solid ${or(gs.formBorderColor, '#E5E7EB')}` } : { border: 'none' }),
    borderRadius: `${or(gs.formBorderRadius, 0)}px`,
    maxHeight: hasMaxH ? px(maxH) : undefined,
    overflowY: hasMaxH ? 'auto' : 'visible',
    width: '100%',
    boxSizing: 'border-box',
    // Text without its own size/weight (HTML inside static content, sub-labels) inherits from the page on the site;
    // the canvas uses the browser defaults instead of wp-admin's 13px/1.4em.
    fontSize: 16,
    lineHeight: 'normal',
    fontWeight: 400,
  }
}

/** Every font a form uses (global, field, label, description, nested container fields). */
export function collectFormFonts(fields, settings) {
  const set = new Set()
  if (settings?.fontFamily) set.add(settings.fontFamily)
  const walk = (list) => {
    for (const f of list || []) {
      if (!f || typeof f !== 'object') continue
      for (const k of ['fontFamily', 'labelFontFamily', 'descriptionFontFamily', 'contentFontFamily']) if (f[k]) set.add(f[k])
      if (f.columns && typeof f.columns === 'object' && !Array.isArray(f.columns)) Object.values(f.columns).forEach((c) => Array.isArray(c) && walk(c))
      if (Array.isArray(f.subfields)) walk(f.subfields)
    }
  }
  walk(fields)
  return [...set]
}

const GRID_PRESETS = {
  single: '1fr',
  equal: 'minmax(0, 1fr) minmax(0, 1fr)',
  'narrow-wide': 'minmax(0, 1fr) minmax(0, 2fr)',
  'wide-narrow': 'minmax(0, 2fr) minmax(0, 1fr)',
  'very-narrow-wide': 'minmax(0, 1fr) minmax(0, 3fr)',
  'wide-very-narrow': 'minmax(0, 3fr) minmax(0, 1fr)',
  'center-wide': 'minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr)',
  'wide-narrow-narrow': 'minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr)',
  'narrow-narrow-wide': 'minmax(0, 1fr) minmax(0, 1fr) minmax(0, 2fr)',
  'wide-narrow-narrow-narrow': 'minmax(0, 3fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)',
  'narrow-wide-narrow-narrow': 'minmax(0, 1fr) minmax(0, 3fr) minmax(0, 1fr) minmax(0, 1fr)',
}

const overlayColor = (color, opacity) => {
  if (!color || opacity === undefined || !(Number(opacity) > 0)) return 'transparent'
  const c = String(color)
  if (c.startsWith('#')) {
    const p = (x) => parseInt(x, 16)
    return `rgba(${p(c.slice(1, 3))}, ${p(c.slice(3, 5))}, ${p(c.slice(5, 7))}, ${Number(opacity) / 100})`
  }
  return c
}

/**
 * Grid columns (render_grid_field). Mobile stacks to one column. `plain`: columns without the grid wrapper styling
 * (background, radius, shadow, custom widths), for containers that draw their own box.
 */
export function gridStyles(fp, previewMode = 'desktop', { plain = false } = {}) {
  const columns = fp.columns && typeof fp.columns === 'object' ? fp.columns : {}
  const keys = Object.keys(columns)
  const count = keys.length || Number(fp.columnCount) || 1
  const cw = or(fp.columnWidths, 'equal')
  let template
  if (count === 1) template = '1fr'
  else if (!plain && cw === 'custom' && Array.isArray(fp.customColumnWidths) && fp.customColumnWidths.length) template = fp.customColumnWidths.map((w) => `minmax(0, ${w}%)`).join(' ')
  else template = GRID_PRESETS[cw] || `repeat(${count}, minmax(0, 1fr))`
  if (previewMode === 'mobile') template = '1fr'
  const gap = !nullish(fp.gap) ? (typeof fp.gap === 'number' ? `${fp.gap}px` : fp.gap) : '0px'
  const entireRadius = fp.borderRadiusScope === 'entire' && fp.borderRadius
  const shadow = fp.dropShadowColor && fp.dropShadowOffsetX !== undefined && fp.dropShadowOffsetY !== undefined && fp.dropShadowBlur !== undefined
    ? `${fp.dropShadowOffsetX}px ${fp.dropShadowOffsetY}px ${fp.dropShadowBlur}px ${fp.dropShadowColor}` : 'none'
  const gp = fp.padding && typeof fp.padding === 'object' ? fp.padding : { top: 0, right: 0, bottom: 0, left: 0 }
  const grid = plain
    ? { display: 'grid', gridTemplateColumns: template, gap: '0px', width: '100%', alignItems: 'stretch' }
    : {
      display: 'grid', gridTemplateColumns: template, gap, width: '100%', alignItems: or(fp.alignItems, 'stretch'),
      backgroundColor: or(fp.backgroundColor, 'transparent'),
      backgroundImage: fp.backgroundImageUrl ? `url(${fp.backgroundImageUrl})` : undefined,
      backgroundSize: or(fp.backgroundImageSize, 'cover'), backgroundPosition: or(fp.backgroundImagePosition, 'center'),
      backgroundRepeat: or(fp.backgroundImageRepeat, 'no-repeat'),
      borderRadius: entireRadius ? `${fp.borderRadius}px` : '0px', overflow: entireRadius ? 'hidden' : 'visible', boxShadow: shadow,
      ...(or(fp.paddingScope, 'entire') === 'entire' ? { padding: `${or(gp.top, 0)}px ${or(gp.right, 0)}px ${or(gp.bottom, 0)}px ${or(gp.left, 0)}px` } : {}),
      position: 'relative',
    }
  const overlay = !plain && fp.backgroundImageUrl ? overlayColor(fp.backgroundOverlayColor, fp.backgroundOverlayOpacity) : 'transparent'
  const cols = keys.map((key) => {
    const cb = (fp.columnBackgrounds && fp.columnBackgrounds[key]) || {}
    const cp = (fp.columnPaddings && fp.columnPaddings[key]) || { top: 0, right: 0, bottom: 0, left: 0 }
    const cr = (fp.columnBorderRadius && fp.columnBorderRadius[key]) || { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 }
    const ds = fp.columnDropShadows && fp.columnDropShadows[key]
    const applyR = fp.borderRadiusScope === 'columns' || fp.borderRadiusScope === key
    const radius = applyR ? `${or(cr.topLeft, 0)}px ${or(cr.topRight, 0)}px ${or(cr.bottomRight, 0)}px ${or(cr.bottomLeft, 0)}px` : '0px'
    const colOverlay = cb.backgroundImageUrl ? overlayColor(cb.backgroundOverlayColor, cb.backgroundOverlayOpacity) : 'transparent'
    return {
      key,
      overlay: colOverlay !== 'transparent' ? { position: 'absolute', inset: 0, backgroundColor: colOverlay, pointerEvents: 'none', borderRadius: radius, zIndex: 1 } : null,
      style: plain
        ? { display: 'flex', flexDirection: 'column', minWidth: 0, width: '100%', backgroundColor: or(cb.backgroundColor, 'transparent'), padding: `${or(cp.top, 0)}px ${or(cp.right, 0)}px ${or(cp.bottom, 0)}px ${or(cp.left, 0)}px` }
        : {
          display: 'flex', flexDirection: 'column', minWidth: 0, width: '100%',
          backgroundColor: or(cb.backgroundColor, 'transparent'),
          backgroundImage: cb.backgroundImageUrl ? `url(${cb.backgroundImageUrl})` : undefined,
          backgroundSize: or(cb.backgroundImageSize, 'cover'), backgroundPosition: or(cb.backgroundImagePosition, 'center'),
          backgroundRepeat: or(cb.backgroundImageRepeat, 'no-repeat'),
          padding: `${or(cp.top, 0)}px ${or(cp.right, 0)}px ${or(cp.bottom, 0)}px ${or(cp.left, 0)}px`,
          borderRadius: radius,
          boxShadow: ds && ds.dropShadowColor && ds.dropShadowOffsetX !== undefined ? `${ds.dropShadowOffsetX}px ${ds.dropShadowOffsetY}px ${ds.dropShadowBlur}px ${ds.dropShadowColor}` : 'none',
          overflow: fp.borderRadiusScope === 'entire' ? 'visible' : 'hidden',
          position: 'relative',
        },
    }
  })
  return {
    grid,
    overlay: overlay !== 'transparent' ? { position: 'absolute', inset: 0, backgroundColor: overlay, pointerEvents: 'none', borderRadius: grid.borderRadius, zIndex: 1 } : null,
    columns: cols,
  }
}

/** Standard checkbox/radio option text (render_checkbox_field / render_radio_field, non-card branch). */
export function choiceOptionStyle(fp, gs, opt) {
  const o = opt && typeof opt === 'object' ? opt : {}
  const fs = !nullish(o.fontSize) ? o.fontSize : !nullish(fp.fontSize) ? fp.fontSize : gs.fontSize
  const lh = !nullish(o.lineHeight) ? o.lineHeight : !nullish(fp.lineHeight) ? fp.lineHeight : gs.lineHeight
  return {
    cursor: 'pointer',
    color: !nullish(o.labelTextColor) ? o.labelTextColor : or(fp.textColor, gs.inputTextColor, gs.primaryTextColor),
    fontSize: px(fs),
    lineHeight: px(lh),
    fontWeight: !nullish(o.labelFontWeight) ? o.labelFontWeight : fp.labelFontWeight !== undefined ? fp.labelFontWeight : or(gs.labelFontWeight, 400),
    fontStyle: or(o.labelFontStyle, fp.labelFontStyle, 'normal'),
    letterSpacing: `${gs.letterSpacing}px`,
  }
}

/** Selected/unselected colours of the storefront's custom checkbox/radio boxes. */
export function choiceColors(fp, gs) {
  const selected = or(fp.type === 'radio' ? fp.radioSelectedColor : fp.checkboxSelectedColor, gs.checkboxSelectedColor, gs.globalColorScheme?.checkboxSelectedColor, '#2563EB')
  const raw = or(fp.checkboxUnselectedColor, gs.checkboxUnselectedColor, gs.globalColorScheme?.checkboxUnselectedColor)
  const unselected = raw && !['#E2E8F0', '#D1D5DB'].includes(String(raw).toUpperCase()) ? raw : '#71717a'
  return { selected, unselected }
}

/** The radio group's own field label (render_radio_field): 14px, label line-height, labelLetterSpacing. */
export function radioLabelStyle(fp, gs, base) {
  return {
    ...base,
    fontSize: '14px',
    fontWeight: fp.labelFontWeight !== undefined ? fp.labelFontWeight : or(gs.labelFontWeight, 600),
    fontStyle: undefined,
    lineHeight: `${or(gs.labelLineHeight, gs.lineHeight)}px`,
    letterSpacing: `${fp.labelLetterSpacing !== undefined ? fp.labelLetterSpacing : gs.letterSpacing}px`,
    textTransform: or(fp.labelTextTransform, 'none'),
    width: 'auto', minWidth: 'auto', maxWidth: 'none',
  }
}

const SYSTEM_FONTS = ['Arial', 'Helvetica', 'Georgia', 'Times New Roman', 'Verdana', 'Trebuchet MS', 'Courier New', 'Lucida Sans', 'Tahoma', 'sans-serif', 'serif', 'monospace', 'inherit']

const SERIF_FONTS = new Set([
  'Playfair Display', 'Cormorant Garamond', 'Merriweather', 'Lora', 'Libre Baskerville',
  'PT Serif', 'Crimson Text', 'EB Garamond', 'Bitter', 'Domine', 'Spectral', 'Vollkorn', 'Fraunces',
])
const MONO_FONTS = new Set([
  'JetBrains Mono', 'Fira Code', 'Roboto Mono', 'Source Code Pro', 'IBM Plex Mono', 'Space Mono', 'Inconsolata',
])

const primaryFontName = (font) => String(font || '').split(',')[0].replace(/['"]/g, '').trim()

/** CSS font-family value with category-appropriate local fallback stack when remote fonts are unavailable. */
export function fontStackCss(font) {
  const clean = primaryFontName(font) || 'Arial'
  if (SERIF_FONTS.has(clean)) return `'${clean}', Georgia, Cambria, 'Times New Roman', Times, serif`
  if (MONO_FONTS.has(clean)) return `'${clean}', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
  return `'${clean}'`
}

/** True only when the Pro add-on explicitly enables remote Google Fonts (wp_localize_script serializes booleans as '1' / ''). */
export function isGoogleFontsEnabled() {
  if (typeof window === 'undefined') return false
  if (!window.wpvfbSettings) return true
  const v = window.wpvfbSettings.googleFontsEnabled
  return v === true || v === '1' || v === 1 || v === 'true'
}

/**
 * Loads a form font the way the published form does (render_form: weights 300–900, no italic faces), so italic
 * text is synthesized exactly like on the site and wraps at the same place.
 */
export function loadFormFont(font) {
  if (typeof document === 'undefined' || !font || !isGoogleFontsEnabled()) return
  const clean = primaryFontName(font)
  if (!clean || SYSTEM_FONTS.includes(clean)) return
  const href = `https://fonts.googleapis.com/css2?family=${clean.replace(/\s/g, '+')}:wght@300;400;500;600;700;800;900&display=swap`
  if (document.querySelector(`link[href="${href}"]`)) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = href
  document.head.appendChild(link)
}
