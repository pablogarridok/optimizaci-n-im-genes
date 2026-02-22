import ImageEditor from "./ImageEditor";
import TestEjercicio3 from "./TestEjercicio3";

const Ejercicio3 = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Ejercicio 3: Manipulación con Canvas</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        Aprende a usar la API Canvas en React para aplicar filtros en tiempo real.
      </p>

      <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-700 text-sm">
        <h2 className="font-bold mb-2">📌 Conceptos clave</h2>
        <ul className="list-disc list-inside space-y-1 text-blue-700 dark:text-blue-300">
          <li><strong>Canvas API</strong>: dibuja y manipula imágenes con JavaScript.</li>
          <li><code>getContext("2d")</code> → contexto 2D del canvas.</li>
          <li><code>getImageData()</code> → obtiene datos de píxeles.</li>
          <li><code>putImageData()</code> → aplica los cambios al canvas.</li>
          <li>Filtros disponibles: escala de grises, inversión, brillo, sépia.</li>
        </ul>
      </div>

      <h2 className="text-xl font-bold mb-4">🎨 Editor de imágenes</h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        ⚠️ Usa imágenes con licencia libre. Ej:{" "}
        <a href="https://unsplash.com" target="_blank" rel="noreferrer" className="text-blue-500 underline">
          Unsplash
        </a>{" "}
        /{" "}
        <a href="https://pexels.com" target="_blank" rel="noreferrer" className="text-blue-500 underline">
          Pexels
        </a>{" "}
        (ambas CC0).
      </p>
      <ImageEditor />

      <TestEjercicio3 />
    </div>
  );
};

export default Ejercicio3;
