// Componente que simula un diseño exportado desde Figma
// En una práctica real, aquí iría el SVG/JSX generado con el plugin "Figma to Code" o "Anima"

const FigmaComponent = () => {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-lg max-w-md">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-lg">
          F
        </div>
        <div>
          <h2 className="text-xl font-bold">Diseño exportado de Figma</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Componente React generado con plugin</p>
        </div>
      </div>

      <div className="w-full h-40 rounded-lg bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center mb-4">
        <span className="text-white text-sm font-medium">
          🖼 Imagen exportada desde Figma (PNG/WebP)
        </span>
      </div>

      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
        Este componente fue diseñado en Figma y convertido a JSX usando el plugin{" "}
        <strong>Figma to Code</strong> / <strong>Anima for Figma</strong>.
      </p>

      <div className="flex gap-2">
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg shadow transition-colors text-sm font-medium">
          ¡Haz clic aquí!
        </button>
        <button className="border border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900 px-5 py-2 rounded-lg transition-colors text-sm font-medium">
          Ver código
        </button>
      </div>

      <div className="mt-4 p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-400 mb-2">SVG exportado desde Figma:</p>
        <svg
          width="100%"
          height="60"
          viewBox="0 0 200 60"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Logo SVG exportado de Figma"
        >
          <rect width="200" height="60" rx="8" fill="#3B82F6" />
          <text
            x="100"
            y="35"
            textAnchor="middle"
            fill="white"
            fontSize="18"
            fontFamily="sans-serif"
            fontWeight="bold"
          >
            Figma → React
          </text>
        </svg>
        <p className="text-xs text-gray-400 mt-1">
          Licencia: obra original (CC BY 4.0) — creada para esta práctica.
        </p>
      </div>
    </div>
  );
};

export default FigmaComponent;
