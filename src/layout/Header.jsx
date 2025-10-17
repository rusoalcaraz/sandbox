export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="h-14 flex items-center justify-between px-4 bg-swearMono-700 text-white shadow">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-white/10 grid place-items-center font-bold">
          S
        </div>
        <h1 className="font-bold tracking-wide">
          SWEAR • Sandbox de Componentes
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm opacity-80 hidden md:inline">
          Tema:
        </span>
        <button
          onClick={onToggleTheme}
          className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition border border-white/10"
        >
          {theme === "dark" ? "🌙 Oscuro" : "☀️ Claro"}
        </button>
      </div>
    </header>
  );
}
