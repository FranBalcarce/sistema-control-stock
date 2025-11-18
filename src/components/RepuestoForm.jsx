import { useState, useEffect } from 'react'
import './RepuestoForm.css'

function RepuestoForm({ repuesto, onAdd, onUpdate, onCancel }) {
  const [formData, setFormData] = useState({
    nombre: '',
    marca: '',
    modelo: '',
    codigo: '',
    precio: '',
    stock: '0'
  })

  useEffect(() => {
    if (repuesto) {
      setFormData({
        nombre: repuesto.nombre || '',
        marca: repuesto.marca || '',
        modelo: repuesto.modelo || '',
        codigo: repuesto.codigo || '',
        precio: repuesto.precio || '',
        stock: repuesto.stock?.toString() || '0'
      })
    }
  }, [repuesto])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.nombre || !formData.marca || !formData.modelo) {
      alert('Por favor completa los campos obligatorios: Nombre, Marca y Modelo')
      return
    }

    const repuestoData = {
      ...formData,
      precio: parseFloat(formData.precio) || 0,
      stock: parseInt(formData.stock) || 0
    }

    if (repuesto) {
      onUpdate({ ...repuestoData, id: repuesto.id })
    } else {
      onAdd(repuestoData)
    }
  }

  return (
    <div className="form-container">
      <form className="repuesto-form" onSubmit={handleSubmit}>
        <h2>{repuesto ? 'Editar Repuesto' : 'Nuevo Repuesto'}</h2>
        
        <div className="form-group">
          <label htmlFor="nombre">
            Nombre <span className="required">*</span>
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej: Filtro de aceite"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="marca">
              Marca <span className="required">*</span>
            </label>
            <input
              type="text"
              id="marca"
              name="marca"
              value={formData.marca}
              onChange={handleChange}
              placeholder="Ej: Toyota"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="modelo">
              Modelo <span className="required">*</span>
            </label>
            <input
              type="text"
              id="modelo"
              name="modelo"
              value={formData.modelo}
              onChange={handleChange}
              placeholder="Ej: Corolla"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="codigo">Código</label>
            <input
              type="text"
              id="codigo"
              name="codigo"
              value={formData.codigo}
              onChange={handleChange}
              placeholder="Código del repuesto"
            />
          </div>

          <div className="form-group">
            <label htmlFor="precio">Precio</label>
            <input
              type="number"
              id="precio"
              name="precio"
              value={formData.precio}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stock Inicial</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="0"
              min="0"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {repuesto ? 'Actualizar' : 'Agregar'}
          </button>
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}

export default RepuestoForm

