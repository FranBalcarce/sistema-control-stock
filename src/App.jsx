import { useState, useEffect } from 'react'
import RepuestoList from './components/RepuestoList'
import RepuestoForm from './components/RepuestoForm'
import SearchBar from './components/SearchBar'
import Login from './components/Login'
import BulkImport from './components/BulkImport'
import {
  subscribeToRepuestos,
  createRepuesto,
  updateRepuesto as updateRepuestoRemote,
  deleteRepuesto as deleteRepuestoRemote
} from './utils/firestore'
import { verifyCredentials, saveAuthSession, loadAuthSession, clearAuthSession } from './utils/auth'
import './App.css'

function App() {
  const [repuestos, setRepuestos] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingRepuesto, setEditingRepuesto] = useState(null)
  const [isSyncing, setIsSyncing] = useState(true)
  const [syncError, setSyncError] = useState('')
  const [authUser, setAuthUser] = useState(() => loadAuthSession())
  const [authError, setAuthError] = useState('')
  const [showImportPanel, setShowImportPanel] = useState(false)
  const [importResult, setImportResult] = useState(null)
  const [isImporting, setIsImporting] = useState(false)

  useEffect(() => {
    const unsubscribe = subscribeToRepuestos(
      (items) => {
        setRepuestos(items)
        setIsSyncing(false)
        setSyncError('')
      },
      () => {
        setSyncError('No se pudieron sincronizar los repuestos con Firebase.')
        setIsSyncing(false)
      }
    )

    return () => unsubscribe?.()
  }, [])

  const getVariants = (repuesto) => {
    if (Array.isArray(repuesto.variantes) && repuesto.variantes.length > 0) {
      return repuesto.variantes
    }
    if (repuesto.marca || repuesto.codigo) {
      return [{
        marca: repuesto.marca || '',
        codigo: repuesto.codigo || '',
        precio: repuesto.precio || 0,
        stock: repuesto.stock || 0
      }]
    }
    return []
  }

  const getTotalStock = (repuesto) =>
    getVariants(repuesto).reduce((sum, variant) => sum + (variant.stock || 0), 0)

  // Agregar nuevo repuesto
  const handleAddRepuesto = async (repuesto) => {
    try {
      await createRepuesto(repuesto)
      setShowForm(false)
    } catch (error) {
      console.error('Error al crear repuesto:', error)
      alert('No se pudo crear el repuesto. Revisá tu conexión e intentá nuevamente.')
    }
  }

  // Actualizar repuesto existente
  const handleUpdateRepuesto = async (updatedRepuesto) => {
    try {
      await updateRepuestoRemote(updatedRepuesto.id, updatedRepuesto)
      setEditingRepuesto(null)
      setShowForm(false)
    } catch (error) {
      console.error('Error al actualizar repuesto:', error)
      alert('No se pudo actualizar el repuesto. Intentá nuevamente.')
    }
  }

  // Eliminar repuesto
  const handleDeleteRepuesto = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este repuesto?')) {
      try {
        await deleteRepuestoRemote(id)
      } catch (error) {
        console.error('Error al eliminar repuesto:', error)
        alert('No se pudo eliminar el repuesto. Revisá la conexión.')
      }
    }
  }

  // Editar repuesto
  const handleEditRepuesto = (repuesto) => {
    setEditingRepuesto(repuesto)
    setShowForm(true)
  }

  const handleUpdateVariantStock = async (repuesto, variantIndex, delta) => {
    const currentVariants = getVariants(repuesto)
    const currentVariant = currentVariants[variantIndex]
    if (!currentVariant) return

    const variants = currentVariants.map((variant, index) => {
      if (index !== variantIndex) return variant
      const newStock = Math.max(0, (variant.stock || 0) + delta)
      if (newStock === (variant.stock || 0)) {
        return variant
      }
      return { ...variant, stock: newStock }
    })

    if (variants[variantIndex] === currentVariant) return

    try {
      await updateRepuestoRemote(repuesto.id, {
        nombre: repuesto.nombre,
        modelo: repuesto.modelo,
        variantes
      })
    } catch (error) {
      console.error('Error al actualizar stock de la variante:', error)
      alert('No se pudo actualizar el stock. Intentá nuevamente.')
    }
  }

  const handleBulkImport = async (items) => {
    setIsImporting(true)
    setImportResult(null)
    let successCount = 0
    let errorCount = 0

    for (const item of items) {
      try {
        await createRepuesto(item)
        successCount += 1
      } catch (error) {
        console.error('Error al importar fila:', error)
        errorCount += 1
      }
    }

    setImportResult({ successCount, errorCount })
    setIsImporting(false)
    if (successCount && !showImportPanel) {
      setShowImportPanel(true)
    }
  }

  // Filtrar repuestos según búsqueda
  const filteredRepuestos = repuestos.filter(repuesto => {
    const search = searchTerm.trim().toLowerCase()
    if (!search) return true

    const variants = getVariants(repuesto)
    const variantMatch = variants.some(variant =>
      variant.marca?.toLowerCase().includes(search) ||
      variant.codigo?.toLowerCase().includes(search)
    )

    return (
      repuesto.nombre?.toLowerCase().includes(search) ||
      repuesto.id?.toLowerCase().includes(search) ||
      repuesto.modelo?.toLowerCase().includes(search) ||
      variantMatch
    )
  })

  const handleLogin = ({ username, password }) => {
    if (verifyCredentials(username, password)) {
      saveAuthSession(username)
      setAuthUser({ username })
      setAuthError('')
    } else {
      setAuthError('Usuario o contraseña incorrectos')
    }
  }

  const handleLogout = () => {
    clearAuthSession()
    setAuthUser(null)
    setAuthError('')
  }

  if (!authUser) {
    return (
      <div className="auth-wrapper">
        <Login onLogin={handleLogin} errorMessage={authError} />
      </div>
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔧 Control de Stock - Repuestos</h1>
        <div className="header-actions">
          <div className="user-chip">
            <span>{authUser.username}</span>
            <button className="btn btn-secondary" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </div>
          <button
            className="btn btn-secondary"
            onClick={() => setShowImportPanel(prev => !prev)}
          >
            {showImportPanel ? 'Ocultar importación' : 'Importar CSV'}
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => {
              setEditingRepuesto(null)
              setShowForm(!showForm)
            }}
          >
            {showForm ? 'Cancelar' : '+ Agregar Repuesto'}
          </button>
        </div>
      </header>

      {syncError && <div className="alert alert-error">{syncError}</div>}

      {showImportPanel && (
        <BulkImport
          onImport={handleBulkImport}
          isProcessing={isImporting}
          importResult={importResult}
          onClose={() => setShowImportPanel(false)}
        />
      )}

      {showForm && (
        <RepuestoForm
          repuesto={editingRepuesto}
          onAdd={handleAddRepuesto}
          onUpdate={handleUpdateRepuesto}
          onCancel={() => {
            setShowForm(false)
            setEditingRepuesto(null)
          }}
        />
      )}

      {isSyncing ? (
        <div className="loading-state">Cargando repuestos desde Firebase...</div>
      ) : (
        <>
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            totalRepuestos={repuestos.length}
            filteredCount={filteredRepuestos.length}
          />

          <RepuestoList
            repuestos={filteredRepuestos}
            onEdit={handleEditRepuesto}
            onDelete={handleDeleteRepuesto}
            onUpdateVariantStock={handleUpdateVariantStock}
          />
        </>
      )}
    </div>
  )
}

export default App

