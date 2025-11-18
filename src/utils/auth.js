const AUTH_STORAGE_KEY = 'authUser'

const DEFAULT_USERS = [
  {
    username: import.meta.env?.VITE_APP_USERNAME?.trim() || 'admin',
    password: import.meta.env?.VITE_APP_PASSWORD?.trim() || 'admin123'
  },
  {
    username: import.meta.env?.VITE_APP_USERNAME_2?.trim() || 'Autoclima',
    password: import.meta.env?.VITE_APP_PASSWORD_2 || 'Autoclimapilar1'
  }
]

const getAllowedUsers = () =>
  DEFAULT_USERS.filter(user => user.username && user.password)

export const verifyCredentials = (username, password) => {
  const normalized = username.trim().toLowerCase()
  return getAllowedUsers().some(
    user =>
      user.username.trim().toLowerCase() === normalized &&
      user.password === password
  )
}

export const saveAuthSession = (username) => {
  try {
    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({ username, timestamp: Date.now() })
    )
    return true
  } catch (error) {
    console.error('No se pudo guardar la sesión:', error)
    return false
  }
}

export const loadAuthSession = () => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed?.username) {
      return parsed
    }
  } catch (error) {
    console.error('No se pudo recuperar la sesión:', error)
  }
  return null
}

export const clearAuthSession = () => {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY)
  } catch (error) {
    console.error('No se pudo cerrar la sesión:', error)
  }
}


