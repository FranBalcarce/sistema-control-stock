import './RepuestoItem.css'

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

const formatCurrency = (value) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 2
  }).format(value || 0)

function RepuestoItem({ repuesto, onEdit, onDelete, onUpdateVariantStock }) {
  const variantes = getVariants(repuesto)
  const totalStock = variantes.reduce((sum, variant) => sum + (variant.stock || 0), 0)

  return (
    <tr className="repuesto-item">
      <td>{repuesto.id}</td>
      <td className="nombre-cell">{repuesto.nombre}</td>
      <td>{repuesto.modelo}</td>
      <td className="variant-cell">
        {variantes.length === 0 ? (
          <span className="variant-pill empty">Sin marcas</span>
        ) : (
          <div className="variant-list">
            {variantes.map((variant, index) => (
              <div className="variant-card" key={`${repuesto.id}-variant-${index}`}>
                <div className="variant-card-header">
                  <div>
                    <strong>{variant.marca || 'Sin marca'}</strong>
                    {variant.codigo && <span className="variant-code">#{variant.codigo}</span>}
                  </div>
                  <span className="variant-price">{formatCurrency(variant.precio)}</span>
                </div>
                <div className="variant-stock">
                  <span>Stock:</span>
                  <div className="stock-controls">
                    <button
                      className="btn-stock btn-minus"
                      onClick={() => onUpdateVariantStock(repuesto, index, -1)}
                      disabled={(variant.stock || 0) === 0}
                      title="Restar 1"
                    >
                      −
                    </button>
                    <span className="stock-value">
                      {variant.stock || 0}
                    </span>
                    <button
                      className="btn-stock btn-plus"
                      onClick={() => onUpdateVariantStock(repuesto, index, 1)}
                      title="Sumar 1"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </td>
      <td className="stock-total">
        {totalStock}
      </td>
      <td className="actions-cell">
        <button
          className="btn btn-edit"
          onClick={() => onEdit(repuesto)}
          title="Editar"
        >
          ✏️
        </button>
        <button
          className="btn btn-delete"
          onClick={() => onDelete(repuesto.id)}
          title="Eliminar"
        >
          🗑️
        </button>
      </td>
    </tr>
  )
}

export default RepuestoItem

