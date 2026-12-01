import { useEffect } from 'react'
import { isGoogleFontsEnabled } from '../utils/resolveFieldStyle'

// The published form (the reference builder engine, trait-assembly.php) loads Google fonts with upright weights only:
//   https://fonts.googleapis.com/css2?family=<Font>:wght@300;400;500;600;700;800;900&display=swap
// Some builder panels request italic faces as well (":ital,wght@…"). With real italic faces the canvas would draw
// italics differently from the site (which synthesises them), so the builder rewrites those links to the
// storefront URL. Returns the normalised href, or null when the link is not a Google css2 font request.
export const STOREFRONT_WEIGHTS = 'wght@300;400;500;600;700;800;900'

export function storefrontFontHref(href) {
  if (typeof href !== 'string' || !href.startsWith('https://fonts.googleapis.com/css2?')) return null
  const m = href.match(/[?&]family=([^:&]+)(?::([^&]*))?/)
  if (!m) return null
  const axes = m[2] || ''
  if (!/ital/.test(axes)) return null
  return `https://fonts.googleapis.com/css2?family=${m[1]}:${STOREFRONT_WEIGHTS}&display=swap`
}

function normaliseLink(link) {
  if (!link || link.tagName !== 'LINK') return
  const href = link.getAttribute('href')
  if (!isGoogleFontsEnabled()) {
    if (typeof href === 'string' && href.startsWith('https://fonts.googleapis.com/')) {
      link.remove()
    }
    return
  }
  const next = storefrontFontHref(href)
  if (!next) return
  if (document.querySelector(`link[href="${next}"]`)) {
    link.remove()
  } else {
    link.setAttribute('href', next)
  }
}

/** Keeps every Google font link in the builder on the storefront's weights-only URL (canvas == site). */
export default function useStorefrontFonts() {
  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return undefined
    document.head.querySelectorAll('link[href^="https://fonts.googleapis.com/css2?"]').forEach(normaliseLink)
    const mo = new MutationObserver((records) => {
      records.forEach((r) => r.addedNodes.forEach((n) => normaliseLink(n)))
    })
    mo.observe(document.head, { childList: true })
    return () => mo.disconnect()
  }, [])
}
