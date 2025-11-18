import './RepuestoItem.css'

function RepuestoItem({ repuesto, onEdit, onDelete, onUpdateStock }) {
  const stockClass = repuesto.stock === 0 
    ? 'stock-zero' 
    : repuesto.stock < 10 
    ? 'stock-low' 
    : 'stock-ok'

  return (
    <tr className={`repuesto-item ${stockClass}`}>
      <td>{repuesto.id}</td>
      <td className="nombre-cell">{repuesto.nombre}</td>
      <td>{repuesto.marca}</td>
      <td>{repuesto.modelo}</td>
      <td>{repuesto.codigo || '-'}</td>
      <td className="precio-cell">
        ${parseFloat(repuesto.precio).toLocaleString('es-AR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}
      </td>
      <td className="stock-cell">
        <div className="stock-controls">
          <button
            className="btn-stock btn-minus"
            onClick={() => onUpdateStock(repuesto.id, -1)}
            title="Restar 1"
          >
            −
          </button>
          <span className={`stock-value ${stockClass}`}>
            {repuesto.stock}
          </span>
          <button
            className="btn-stock btn-plus"
            onClick={() => onUpdateStock(repuesto.id, 1)}
            title="Sumar 1"
          >
            +
          </button>
        </div>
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

