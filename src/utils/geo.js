/**
 * Infer country code from browser locale (e.g. "en-US" -> "US").
 * Used as default country for the phone input.
 * @returns {string|null}
 */
export function getCountryFromLocale() {
  const locale = navigator.language || navigator.languages?.[0] || ''
  const part = locale.split('-')[1]
  return part && part.length === 2 ? part.toUpperCase() : null
}
