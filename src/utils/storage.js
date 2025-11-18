// Utilidad para manejar localStorage de forma segura

const STORAGE_KEY = 'repuestos'

export const saveRepuestos = (repuestos) => {
  try {
    if (typeof Storage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(repuestos))
      return true
    } else {
      console.error('localStorage no está disponible')
      return false
    }
  } catch (error) {
    console.error('Error al guardar en localStorage:', error)
    // Si el almacenamiento está lleno, intentar limpiar y guardar
    try {
      localStorage.clear()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(repuestos))
      return true
    } catch (retryError) {
      console.error('Error al intentar guardar después de limpiar:', retryError)
      return false
    }
  }
}

export const loadRepuestos = () => {
  try {
    if (typeof Storage !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          return parsed
        }
      }
    }
  } catch (error) {
    console.error('Error al cargar del localStorage:', error)
  }
  return []
}

export const clearRepuestos = () => {
  try {
    if (typeof Storage !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY)
      return true
    }
  } catch (error) {
    console.error('Error al limpiar localStorage:', error)
  }
  return false
}

