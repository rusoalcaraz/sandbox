import { useState } from "react";

const base =
  "inline-flex items-center justify-center rounded-xl border text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

export default function Boton() {
  const [variant, setVariant] = useState("primario");
  const [size, setSize] = useState("md");
  const [disabled, setDisabled] = useState(false);

  const variants = {
    primario:
      "bg-swearMono-700 hover:bg-swearMono-800 text-white border-swearMono-800",
    secundario:
      "bg-white hover:bg-swearInk-50 text-swearInk-800 border-swearInk-300",
    fantasma:
      "bg-transparent hover:bg-swearInk-100 text-swearInk-800 border-transparent",
    peligro:
      "bg-danger hover:bg-danger/90 text-white border-danger/80",
  };

  const sizes = {
    sm: "h-8 px-3",
    md: "h-10 px-4",
    lg: "h-12 px-6",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-sm text-swearInk-500">Variante</label>
        <select
          className="px-2 py-1 border rounded-md"
          value={variant}
          onChange={(e) => setVariant(e.target.value)}
        >
          {Object.keys(variants).map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
        <label className="text-sm text-swearInk-500 ml-4">
          Tamaño
        </label>
        <select
          className="px-2 py-1 border rounded-md"
          value={size}
          onChange={(e) => setSize(e.target.value)}
        >
          {Object.keys(sizes).map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
        <label className="text-sm text-swearInk-500 ml-4 flex items-center gap-2">
          <input
            type="checkbox"
            checked={disabled}
            onChange={(e) => setDisabled(e.target.checked)}
          />
          Deshabilitado
        </label>
      </div>

      <div className="space-x-3">
        <button
          className={`${base} ${variants[variant]} ${sizes[size]}`}
          disabled={disabled}
        >
          Acción
        </button>
        <button
          className={`${base} ${variants.secundario} ${sizes[size]}`}
          disabled={disabled}
        >
          Secundario
        </button>
        <button
          className={`${base} ${variants.fantasma} ${sizes[size]}`}
          disabled={disabled}
        >
          Fantasma
        </button>
        <button
          className={`${base} ${variants.peligro} ${sizes[size]}`}
          disabled={disabled}
        >
          Peligro
        </button>
      </div>
    </div>
  );
}
