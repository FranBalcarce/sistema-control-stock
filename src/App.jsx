import { useState, useEffect } from 'react'
import RepuestoList from './components/RepuestoList'
import RepuestoForm from './components/RepuestoForm'
import SearchBar from './components/SearchBar'
import { saveRepuestos, loadRepuestos } from './utils/storage'
import './App.css'

function App() {
  const [repuestos, setRepuestos] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingRepuesto, setEditingRepuesto] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)

  // Cargar datos del localStorage al iniciar
  useEffect(() => {
    const loaded = loadRepuestos()
    if (loaded && Array.isArray(loaded)) {
      setRepuestos(loaded)
    }
    setIsLoaded(true)
  }, [])

  // Guardar en localStorage cuando cambien los repuestos (solo después de cargar)
  useEffect(() => {
    if (isLoaded) {
      const saved = saveRepuestos(repuestos)
      if (!saved) {
        console.warn('No se pudieron guardar los datos en localStorage')
      }
    }
  }, [repuestos, isLoaded])

  // Agregar nuevo repuesto
  const handleAddRepuesto = (repuesto) => {
    const newRepuesto = {
      id: Date.now().toString(),
      ...repuesto,
      stock: parseInt(repuesto.stock) || 0
    }
    setRepuestos([...repuestos, newRepuesto])
    setShowForm(false)
  }

  // Actualizar repuesto existente
  const handleUpdateRepuesto = (updatedRepuesto) => {
    setRepuestos(repuestos.map(rep => 
      rep.id === updatedRepuesto.id ? updatedRepuesto : rep
    ))
    setEditingRepuesto(null)
    setShowForm(false)
  }

  // Eliminar repuesto
  const handleDeleteRepuesto = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este repuesto?')) {
      setRepuestos(repuestos.filter(rep => rep.id !== id))
    }
  }

  // Editar repuesto
  const handleEditRepuesto = (repuesto) => {
    setEditingRepuesto(repuesto)
    setShowForm(true)
  }

  // Actualizar stock (sumar o restar)
  const handleUpdateStock = (id, cantidad) => {
    setRepuestos(repuestos.map(rep => {
      if (rep.id === id) {
        const newStock = Math.max(0, rep.stock + cantidad)
        return { ...rep, stock: newStock }
      }
      return rep
    }))
  }

  // Filtrar repuestos según búsqueda
  const filteredRepuestos = repuestos.filter(repuesto => {
    const search = searchTerm.toLowerCase()
    return (
      repuesto.nombre.toLowerCase().includes(search) ||
      repuesto.id.toLowerCase().includes(search) ||
      repuesto.marca.toLowerCase().includes(search) ||
      repuesto.modelo.toLowerCase().includes(search) ||
      repuesto.codigo?.toLowerCase().includes(search)
    )
  })

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔧 Control de Stock - Repuestos</h1>
        <button 
          className="btn btn-primary"
          onClick={() => {
            setEditingRepuesto(null)
            setShowForm(!showForm)
          }}
        >
          {showForm ? 'Cancelar' : '+ Agregar Repuesto'}
        </button>
      </header>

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
        onUpdateStock={handleUpdateStock}
      />
    </div>
  )
}

export default App

