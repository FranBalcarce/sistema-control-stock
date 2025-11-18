import { useRef, useState } from 'react'
import Papa from 'papaparse'
import './BulkImport.css'

const REQUIRED_FIELDS = ['nombre', 'marca', 'modelo']

const sanitizeValue = (value) => (typeof value === 'string' ? value.trim() : value ?? '')

const normalizeRow = (row) => ({
  nombre: sanitizeValue(row.nombre),
  marca: sanitizeValue(row.marca),
  modelo: sanitizeValue(row.modelo),
  codigo: sanitizeValue(row.codigo),
  precio: Number(row.precio) || 0,
  stock: Math.max(0, parseInt(row.stock, 10) || 0)
})

const BulkImport = ({ onImport, isProcessing, importResult, onClose }) => {
  const fileInputRef = useRef(null)
  const [parseError, setParseError] = useState('')

  const handleSelectFile = () => {
    fileInputRef.current?.click()
  }

  const validateRow = (row, index) => {
    const missingFields = REQUIRED_FIELDS.filter(
      (field) => !sanitizeValue(row[field])
    )
    if (missingFields.length) {
      return `Fila ${index + 1}: faltan ${missingFields.join(', ')}`
    }
    return null
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    setParseError('')

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors?.length) {
          setParseError('No se pudo leer el archivo. Verificá que sea CSV.')
          return
        }

        const rows = results.data
        const errors = []
        const validRows = []

        rows.forEach((row, index) => {
          const validation = validateRow(row, index)
          if (validation) {
            errors.push(validation)
          } else {
            validRows.push(normalizeRow(row))
          }
        })

        if (errors.length) {
          setParseError(errors.join(' | '))
          return
        }

        if (!validRows.length) {
          setParseError('El archivo no tiene filas válidas.')
          return
        }

        onImport(validRows)
      },
      error: () => {
        setParseError('Hubo un problema al leer el archivo. Intentá nuevamente.')
      }
    })

    event.target.value = ''
  }

  const handleDownloadTemplate = () => {
    const csvContent =
      'nombre,marca,modelo,codigo,precio,stock\n' +
      'Filtro de aceite,Toyota,Corolla,FA-123,15000,10\n'
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'plantilla-repuestos.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="import-panel">
      <div className="import-header">
        <div>
          <h2>Importar desde Excel (CSV)</h2>
          <p>Exportá tu planilla como CSV y cargá múltiples repuestos de una sola vez.</p>
        </div>
        <button className="btn btn-secondary" onClick={onClose}>
          Cerrar
        </button>
      </div>

      <div className="import-actions">
        <button className="btn btn-primary" onClick={handleSelectFile} disabled={isProcessing}>
          {isProcessing ? 'Importando...' : 'Seleccionar archivo CSV'}
        </button>
        <button className="btn btn-secondary outline" onClick={handleDownloadTemplate}>
          Descargar plantilla
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          hidden
        />
      </div>

      <ul className="import-instructions">
        <li>El archivo debe tener las columnas: nombre, marca, modelo, codigo, precio, stock.</li>
        <li>Los campos nombre, marca y modelo son obligatorios.</li>
        <li>Podés exportar un Excel como CSV (Archivo &gt; Guardar como &gt; CSV).</li>
      </ul>

      {parseError && <div className="alert alert-error">{parseError}</div>}

      {importResult && (
        <div className="import-result">
          <p>
            <strong>{importResult.successCount}</strong> repuestos importados correctamente.
          </p>
          {importResult.errorCount > 0 && (
            <p className="import-result-errors">
              {importResult.errorCount} filas no pudieron importarse.
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default BulkImport


