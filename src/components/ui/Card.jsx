export default function CardDemo() {
  return (
    <div
      className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1"
    >
      {[1, 2, 3].map((i) => (
        <article
          key={i}
          className="rounded-2xl border border-swearInk-200
            dark:border-swearInk-700 bg-white dark:bg-swearInk-800 shadow-sm
            overflow-hidden"
        >
          <div className="h-24 bg-swearMono-500"></div>
          <div className="p-4">
            <h3 className="font-bold text-swearInk-800 dark:text-white">
              Tarjeta #{i}
            </h3>
            <p className="text-sm text-swearInk-600 dark:text-swearInk-300 mt-1">
              Componente de tarjeta para previsualizar estilos, radios, sombras
              y tipografía.
            </p>
            <div className="mt-3 flex gap-2">
              <button
                className="px-3 py-2 rounded-lg bg-swearMono-700
                  hover:bg-swearMono-800 text-white text-sm"
              >
                Acción
              </button>
              <button
                className="px-3 py-2 rounded-lg border border-swearInk-300
                  text-swearInk-800 text-sm bg-white hover:bg-swearInk-50"
              >
                Secundaria
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
