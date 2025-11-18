import RepuestoItem from './RepuestoItem'
import './RepuestoList.css'

function RepuestoList({ repuestos, onEdit, onDelete, onUpdateStock }) {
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
            <th>Marca</th>
            <th>Modelo</th>
            <th>Código</th>
            <th>Precio</th>
            <th>Stock</th>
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
              onUpdateStock={onUpdateStock}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default RepuestoList

