export const API_ROOT = import.meta.env.VITE_API_URL || ''
export const imageUrl = (path) => path?.startsWith('http') ? path : `${API_ROOT}${path || ''}`
export const formatPrice = (value, currency = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value || 0)
export const api = async (path, options = {}) => {
  const token = localStorage.getItem('modimal_token')
  const response = await fetch(`${API_ROOT}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })
  const body = await response.json().catch(() => ({}))
  if (!response.ok || body.success === false) throw new Error(body.message || 'Request failed. Please try again.')
  return body
}
export const cartRead = () => {
  try { return JSON.parse(localStorage.getItem('modimal_cart') || '[]') } catch { return [] }
}
export const cartWrite = (items) => {
  localStorage.setItem('modimal_cart', JSON.stringify(items))
  window.dispatchEvent(new Event('modimal:cart'))
}
