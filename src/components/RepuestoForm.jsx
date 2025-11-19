import { useState, useEffect } from 'react'
import './RepuestoForm.css'

const blankVariant = () => ({ marca: '', codigo: '', precio: '', stock: '0' })

function RepuestoForm({ repuesto, onAdd, onUpdate, onCancel }) {
  const [formData, setFormData] = useState({
    nombre: '',
    modelo: '',
    variantes: [blankVariant()]
  })

  useEffect(() => {
    if (repuesto) {
      const variantes = Array.isArray(repuesto.variantes) && repuesto.variantes.length > 0
        ? repuesto.variantes
        : [{
            marca: repuesto.marca || '',
            codigo: repuesto.codigo || ''
          }]

      setFormData({
        nombre: repuesto.nombre || '',
        modelo: repuesto.modelo || '',
        precio: repuesto.precio || '',
        stock: repuesto.stock?.toString() || '0',
        variantes: variantes.map(variant => ({
          marca: variant.marca || '',
          codigo: variant.codigo || '',
          precio: variant.precio?.toString() || '',
          stock: (variant.stock ?? '').toString() || '0'
        }))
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

  const handleVariantChange = (index, field, value) => {
    setFormData(prev => {
      const variantes = [...prev.variantes]
      variantes[index] = {
        ...variantes[index],
        [field]: value
      }
      return { ...prev, variantes }
    })
  }

  const handleAddVariant = () => {
    setFormData(prev => ({
      ...prev,
      variantes: [...prev.variantes, blankVariant()]
    }))
  }

  const handleRemoveVariant = (index) => {
    setFormData(prev => {
      if (prev.variantes.length === 1) return prev
      const variantes = prev.variantes.filter((_, i) => i !== index)
      return { ...prev, variantes }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.nombre || !formData.modelo) {
      alert('Por favor completa los campos obligatorios: Nombre y Modelo')
      return
    }

    const variantesLimpias = formData.variantes
      .map(variant => ({
        marca: variant.marca?.trim() || '',
        codigo: variant.codigo?.trim() || '',
        precio: parseFloat(variant.precio) || 0,
        stock: Math.max(0, parseInt(variant.stock, 10) || 0)
      }))
      .filter(variant => variant.marca)

    if (variantesLimpias.length === 0) {
      alert('Agrega al menos una marca para este repuesto')
      return
    }

    const repuestoData = {
      ...formData,
      precio: parseFloat(formData.precio) || 0,
      stock: parseInt(formData.stock) || 0,
      variantes: variantesLimpias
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

        <div className="form-group variant-section">
          <div className="variant-header">
            <label>
              Marcas y códigos <span className="required">*</span>
            </label>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleAddVariant}
            >
              + Agregar otra marca
            </button>
          </div>

          {formData.variantes.map((variant, index) => (
            <div className="variant-row" key={`variant-${index}`}>
              <div className="variant-field">
                <input
                  type="text"
                  placeholder="Marca"
                  value={variant.marca}
                  onChange={(e) => handleVariantChange(index, 'marca', e.target.value)}
                  required
                />
              </div>
              <div className="variant-field">
                <input
                  type="text"
                  placeholder="Código (opcional)"
                  value={variant.codigo}
                  onChange={(e) => handleVariantChange(index, 'codigo', e.target.value)}
                />
              </div>
              <div className="variant-field">
                <input
                  type="number"
                  placeholder="Precio"
                  value={variant.precio}
                  onChange={(e) => handleVariantChange(index, 'precio', e.target.value)}
                  step="0.01"
                  min="0"
                  required
                />
              </div>
              <div className="variant-field">
                <input
                  type="number"
                  placeholder="Stock"
                  value={variant.stock}
                  onChange={(e) => handleVariantChange(index, 'stock', e.target.value)}
                  min="0"
                  required
                />
              </div>
              {formData.variantes.length > 1 && (
                <button
                  type="button"
                  className="btn variant-remove"
                  onClick={() => handleRemoveVariant(index)}
                  title="Eliminar marca"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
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

