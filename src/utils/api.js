// Thin wrapper over the plugin REST API (nonce + JSON). Throws on non-2xx with the server message.
export const hasApi = () => typeof wpvfbSettings !== 'undefined'

export async function apiRequest(path, { method = 'GET', body } = {}) {
  if (!hasApi()) throw new Error('WordPress REST API not available')
  const res = await fetch(`${wpvfbSettings.apiUrl}${path}`, {
    method,
    headers: {
      'X-WP-Nonce': wpvfbSettings.nonce,
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
  let data = null
  try { data = await res.json() } catch (e) { data = null }
  if (!res.ok) throw new Error((data && data.message) || `Request failed (${res.status})`)
  return data
}
