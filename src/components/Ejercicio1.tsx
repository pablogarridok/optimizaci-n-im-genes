import ImageOptimizer from "./ImageOptimizer";
import TestEjercicio1 from "./TestEjercicio1";

const Ejercicio1 = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Ejercicio 1: Optimización de Imágenes</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Comprende la importancia de la optimización de imágenes y aprende a comparar formatos.
      </p>

      <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-700">
        <h2 className="font-bold text-blue-800 dark:text-blue-200 mb-2">📌 Conceptos clave</h2>
        <ul className="text-sm text-blue-700 dark:text-blue-300 list-disc list-inside space-y-1">
          <li>Diferencias entre <strong>JPEG, PNG, WebP y AVIF</strong></li>
          <li>Compresión <strong>con pérdida</strong> vs. <strong>sin pérdida</strong></li>
          <li>Herramientas online para optimizar imágenes</li>
          <li>Implementación de conversión en React con tabla interactiva</li>
        </ul>
      </div>

      <h2 className="text-xl font-bold mb-4">🖼 Subir y comparar imagen</h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        ⚠️ Usa imágenes con licencia libre (CC0 / dominio público). Ej: <a href="https://unsplash.com" target="_blank" rel="noreferrer" className="text-blue-500 underline">Unsplash</a>.
      </p>
      <ImageOptimizer />

      <TestEjercicio1 />
    </div>
  );
};

export default Ejercicio1;
