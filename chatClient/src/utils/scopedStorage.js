const PROFILE_ID_SESSION_KEY = 'coMessager-profileId'

let cachedProfileId = null

export function getProfileId() {
  if (cachedProfileId) return cachedProfileId
  if (typeof window === 'undefined') return 'server'

  try {
    const searchParams = new URLSearchParams(window.location.search || '')
    const hash = window.location.hash || ''
    const hashQueryIndex = hash.indexOf('?')
    const hashQuery = hashQueryIndex >= 0 ? hash.slice(hashQueryIndex + 1) : ''
    const hashParams = new URLSearchParams(hashQuery)
    const fromQuery =
      searchParams.get('profile') || searchParams.get('p') || searchParams.get('sid') ||
      hashParams.get('profile') || hashParams.get('p') || hashParams.get('sid')
    if (fromQuery) {
      window.sessionStorage.setItem(PROFILE_ID_SESSION_KEY, fromQuery)
      cachedProfileId = fromQuery
      return cachedProfileId
    }
  } catch (e) {}

  try {
    const fromSession = window.sessionStorage.getItem(PROFILE_ID_SESSION_KEY)
    if (fromSession) {
      cachedProfileId = fromSession
      return cachedProfileId
    }
  } catch (e) {}

  const generated = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`
  try {
    window.sessionStorage.setItem(PROFILE_ID_SESSION_KEY, generated)
  } catch (e) {}
  cachedProfileId = generated
  return cachedProfileId
}

export function getScopedKey(key) {
  return `coMessager:${getProfileId()}:${key}`
}

function createStorage(getStorage) {
  const safeGetStorage = () => {
    try {
      return getStorage()
    } catch (e) {
      return null
    }
  }

  return {
    getItem(key, { legacyKey, migrate = false } = {}) {
      const storage = safeGetStorage()
      if (!storage) return null
      const scopedKey = getScopedKey(key)
      const val = storage.getItem(scopedKey)
      if (val !== null && val !== undefined && val !== '') return val
      if (!legacyKey) return val
      const legacyVal = storage.getItem(legacyKey)
      if (migrate && legacyVal !== null && legacyVal !== undefined && legacyVal !== '') {
        storage.setItem(scopedKey, legacyVal)
      }
      return legacyVal
    },
    setItem(key, value) {
      const storage = safeGetStorage()
      if (!storage) return
      storage.setItem(getScopedKey(key), value)
    },
    removeItem(key, { legacyKey } = {}) {
      const storage = safeGetStorage()
      if (!storage) return
      storage.removeItem(getScopedKey(key))
      if (legacyKey) storage.removeItem(legacyKey)
    },
    getJson(key, { legacyKey, migrate = false, defaultValue = null } = {}) {
      const val = this.getItem(key, { legacyKey, migrate })
      if (val === null || val === undefined || val === '') return defaultValue
      try {
        return JSON.parse(val)
      } catch (e) {
        return defaultValue
      }
    },
    setJson(key, value) {
      this.setItem(key, JSON.stringify(value))
    }
  }
}

export const scopedSessionStorage = createStorage(() => window.sessionStorage)
export const scopedLocalStorage = createStorage(() => window.localStorage)
