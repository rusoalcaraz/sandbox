import { useEffect, useState } from 'react'
import Header from './layout/Header.jsx'
import Sidebar from './layout/Sidebar.jsx'
import Boton from './components/ui/Boton.jsx'
import Tabla from './components/ui/Tabla.jsx'
import CardDemo from './components/ui/Card.jsx'

export default function App() {
  const [openDropdown, setOpenDropdown] = useState(true)
  const [selected, setSelected] = useState('Boton')
  const [theme, setTheme] = useState('light')
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    const html = document.documentElement
    if (theme === 'dark') html.setAttribute('data-theme', 'dark')
    else html.removeAttribute('data-theme')
  }, [theme])

  const renderContent = () => {
    switch (selected) {
      case 'Boton':
        return <Boton />
      case 'Tabla':
        return <Tabla />
      case 'Card':
        return <CardDemo />
      default:
        return <div className="p-6">Selecciona un componente.</div>
    }
  }

  return (
    <div
      className="min-h-screen grid"
      style={{
        gridTemplateRows: '56px 1fr',
        gridTemplateColumns: collapsed ? '72px 1fr' : '260px 1fr',
      }}
    >
      {/* Sidebar ocupa toda la altura (filas 1 y 2) */}
      <aside
        className="row-span-2 col-[1] bg-swearInk-50 dark:bg-swearInk-900
          text-swearInk-800 dark:text-swearInk-200 border-r border-swearInk-200
          dark:border-swearInk-800 overflow-y-auto overflow-x-hidden scroll-thin
          z-20"
      >
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          openDropdown={openDropdown}
          setOpenDropdown={setOpenDropdown}
          selected={selected}
          onSelect={setSelected}
        />
      </aside>

      {/* Header solo en la columna 2 */}
      <div className="row-[1] col-[2]">
        <Header
          theme={theme}
          onToggleTheme={() =>
            setTheme((t) => (t === 'light' ? 'dark' : 'light'))
          }
        />
      </div>

      {/* Main en la columna 2 */}
      <main className="row-[2] col-[2] bg-swearInk-50 dark:bg-swearInk-900 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-4 text-sm text-swearInk-500">
            Sandbox / Componentes /{' '}
            <span className="font-semibold text-swearInk-700">{selected}</span>
          </div>
          <div
            className="bg-white dark:bg-swearInk-800 rounded-2xl shadow-md p-6
              border border-swearInk-200 dark:border-swearInk-700"
          >
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  )
}
