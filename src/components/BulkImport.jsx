import { useRef, useState } from 'react'
import Papa from 'papaparse'
import './BulkImport.css'

const REQUIRED_FIELDS = ['nombre', 'marca', 'modelo', 'precio', 'stock']

const sanitizeValue = (value) => (typeof value === 'string' ? value.trim() : value ?? '')

const buildVariantsFromRow = (row) => {
  const variants = []

  const pushVariant = (marcaRaw, codigoRaw, precioRaw, stockRaw) => {
    const marca = sanitizeValue(marcaRaw)
    if (!marca) return
    variants.push({
      marca,
      codigo: sanitizeValue(codigoRaw),
      precio: Number(precioRaw) || 0,
      stock: Math.max(0, parseInt(stockRaw, 10) || 0)
    })
  }

  // Marca/código principales
  pushVariant(row.marca, row.codigo, row.precio, row.stock)

  // Columnas marca_2, marca_3, etc.
  Object.keys(row)
    .filter((key) => /^marca_\d+$/i.test(key))
    .forEach((key) => {
      const index = key.split('_')[1]
      pushVariant(
        row[key],
        row[`codigo_${index}`],
        row[`precio_${index}`],
        row[`stock_${index}`]
      )
    })

  // Columna "variantes" con formato Marca:Codigo:Precio:Stock
  if (row.variantes) {
    row.variantes.split('|').forEach((combo) => {
      const [marca, codigo, precio, stock] = combo.split(':')
      pushVariant(marca, codigo, precio, stock)
    })
  }

  return variants
}

const normalizeRow = (row) => ({
  nombre: sanitizeValue(row.nombre),
  modelo: sanitizeValue(row.modelo),
  variantes: buildVariantsFromRow(row)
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

    const variantes = buildVariantsFromRow(row)
    if (variantes.length === 0) {
      return `Fila ${index + 1}: agregá al menos una marca`
    }
    const invalidPrecioStock = variantes.some(
      (variant) => typeof variant.precio !== 'number' || isNaN(variant.precio)
    )
    if (invalidPrecioStock) {
      return `Fila ${index + 1}: verificá precios y stock de cada marca`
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
      'nombre,marca,modelo,codigo,precio,stock,marca_2,codigo_2,precio_2,stock_2\n' +
      'Filtro de aceite,Toyota,Corolla,FA-123,15000,10,ACME,FA-999,18000,5\n'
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
        <li>Columnas mínimas: nombre, marca, modelo, codigo, precio, stock.</li>
        <li>Para más marcas del mismo repuesto, agregá columnas <code>marca_2</code>, <code>codigo_2</code>, <code>precio_2</code>, <code>stock_2</code> (y así sucesivamente) o usá la columna <code>variantes</code> con el formato <em>Marca:Codigo:Precio:Stock</em>.</li>
        <li>Los campos nombre, marca, modelo, precio y stock son obligatorios.</li>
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


