import './SearchBar.css'

function SearchBar({ searchTerm, onSearchChange, totalRepuestos, filteredCount }) {
  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Buscar por nombre, ID, marca, modelo o código..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchTerm && (
          <button
            className="clear-search"
            onClick={() => onSearchChange('')}
            title="Limpiar búsqueda"
          >
            ✕
          </button>
        )}
      </div>
      <div className="search-stats">
        <span>
          Mostrando {filteredCount} de {totalRepuestos} repuestos
        </span>
      </div>
    </div>
  )
}

export default SearchBar

