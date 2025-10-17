const itemBase =
  "flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-swearInk-800 transition";
const subItem =
  "block w-full text-left px-3 py-2 rounded-md hover:bg-swearInk-800";

export default function Sidebar({
  collapsed,
  setCollapsed,
  openDropdown,
  setOpenDropdown,
  selected,
  onSelect,
}) {
  return (
    <div
      className={`relative h-full w-full p-3 transition-[width] duration-200`}
    >
      {/* Pestaña tipo archivero para colapsar/expandir */}
      <button
        onClick={() => setCollapsed((v) => !v)}
        className="absolute top-1/2 right-0 -translate-y-1/2 w-7 py-3 rounded-l-2xl border border-white/20 bg-swearInk-900 text-swearInk-100 shadow hover:bg-swearInk-800 z-20"
        title={collapsed ? "Expandir" : "Colapsar"}
        aria-label={
          collapsed ? "Expandir sidebar" : "Colapsar sidebar"
        }
      >
        {collapsed ? "⟩" : "⟨"}
      </button>

      {/* Etiqueta de sección */}
      <div className="flex items-center justify-between mb-3">
        <span
          className={`text-xs uppercase tracking-wider text-swearInk-400 ${
            collapsed ? "opacity-0 pointer-events-none" : ""
          }`}
        >
          Navegación
        </span>
      </div>

      {/* Dropdown Componentes */}
      <div className="space-y-1">
        <button
          onClick={() => setOpenDropdown((v) => !v)}
          className={`${itemBase} bg-swearInk-800/40 border border-swearInk-700`}
        >
          <span className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-swearMono-500"></span>
            {!collapsed && (
              <span className="font-semibold">Componentes</span>
            )}
          </span>
          {!collapsed && (
            <span className="text-swearInk-400">
              {openDropdown ? "▾" : "▸"}
            </span>
          )}
        </button>

        {/* Submenús */}
        <div
          className={`${
            openDropdown && !collapsed
              ? "grid-rows-[1fr]"
              : "grid-rows-[0fr]"
          } grid transition-all duration-200`}
        >
          <div className="overflow-hidden">
            <ul className="mt-1 space-y-1 pl-2">
              {["Boton", "Tabla", "Card"].map((name) => (
                <li key={name}>
                  <button
                    className={`${subItem} ${
                      selected === name
                        ? "bg-swearMono-700/20 border border-swearMono-700 text-white"
                        : "text-swearInk-200 border border-transparent"
                    }`}
                    onClick={() => onSelect(name)}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Más grupos si los necesitas */}
    </div>
  );
}
