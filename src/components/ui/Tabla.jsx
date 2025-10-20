import { useMemo, useState } from 'react'

const headers = [
  { key: 'id', label: 'ID' },
  { key: 'nombre', label: 'Nombre' },
  { key: 'grado', label: 'Grado' },
  { key: 'unidad', label: 'Unidad' },
]

const rows = [
  { id: 1, nombre: 'Juárez', grado: 'Subteniente', unidad: 'Infantería' },
  { id: 2, nombre: 'Zamora', grado: 'Cap. 2/o', unidad: 'Caballería' },
  { id: 3, nombre: 'Hernández', grado: 'Teniente', unidad: 'Artillería' },
  { id: 4, nombre: 'López', grado: 'Sgto. 1/o', unidad: 'Ingenieros' },
]

export default function Tabla() {
  const [sortKey, setSortKey] = useState('id')
  const [asc, setAsc] = useState(true)

  const sorted = useMemo(() => {
    const data = [...rows]
    data.sort((a, b) => {
      if (a[sortKey] < b[sortKey]) return asc ? -1 : 1
      if (a[sortKey] > b[sortKey]) return asc ? 1 : -1
      return 0
    })
    return data
  }, [sortKey, asc])

  const thClass =
    'px-4 py-2 text-left text-sm font-semibold text-swearInk-600 border-b border-swearInk-200'
  const tdClass =
    'px-4 py-2 text-sm text-swearInk-800 border-b border-swearInk-100 dark:text-swearInk-200 dark:border-swearInk-700'

  const handleSort = (key) => {
    if (key === sortKey) setAsc((a) => !a)
    else {
      setSortKey(key)
      setAsc(true)
    }
  }

  return (
    <div
      className="overflow-hidden rounded-2xl border border-swearInk-200
        dark:border-swearInk-700 bg-white dark:bg-swearInk-800 shadow-md"
    >
      <table className="w-full">
        <thead className="bg-swearInk-50 dark:bg-swearInk-900/50">
          <tr>
            {headers.map((h) => (
              <th key={h.key} className={thClass}>
                <button
                  className="flex items-center gap-1 hover:underline"
                  onClick={() => handleSort(h.key)}
                >
                  {h.label}
                  {sortKey === h.key && (
                    <span className="text-xs">{asc ? '▲' : '▼'}</span>
                  )}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => (
            <tr
              key={r.id}
              className="odd:bg-white even:bg-swearInk-50/50
                dark:odd:bg-swearInk-800 dark:even:bg-swearInk-900/40"
            >
              <td className={tdClass}>{r.id}</td>
              <td className={tdClass}>{r.nombre}</td>
              <td className={tdClass}>{r.grado}</td>
              <td className={tdClass}>{r.unidad}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
