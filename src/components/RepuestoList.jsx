import RepuestoItem from './RepuestoItem'
import './RepuestoList.css'

function RepuestoList({ repuestos, onEdit, onDelete, onUpdateVariantStock }) {
  if (repuestos.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay repuestos registrados. ¡Agrega uno para comenzar!</p>
      </div>
    )
  }

  return (
    <div className="repuesto-list-container">
      <table className="repuesto-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Modelo</th>
            <th>Marcas / Códigos / Precio / Stock</th>
            <th>Stock total</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {repuestos.map(repuesto => (
            <RepuestoItem
              key={repuesto.id}
              repuesto={repuesto}
              onEdit={onEdit}
              onDelete={onDelete}
              onUpdateVariantStock={onUpdateVariantStock}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default RepuestoList

