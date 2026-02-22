import FigmaComponent from "./FigmaComponent";
import TestEjercicio4 from "./TestEjercicio4";

const Ejercicio4 = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Ejercicio 4: Figma a React</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        Diseña en Figma, expórtalo y conviértelo en componentes React reutilizables.
      </p>

      <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-700 text-sm">
        <h2 className="font-bold mb-2">📌 Conceptos clave</h2>
        <ul className="list-disc list-inside space-y-1 text-blue-700 dark:text-blue-300">
          <li><strong>Figma to Code</strong> → convierte diseños en JSX</li>
          <li><strong>Anima for Figma</strong> → genera HTML/CSS/React automáticamente</li>
          <li><strong>SVG Export</strong> → exporta SVGs optimizados</li>
          <li><strong>Tailwind CSS for Figma</strong> → transforma diseños en clases Tailwind</li>
          <li>Formatos recomendados: <strong>PNG/WebP</strong> para imágenes, <strong>SVG</strong> para iconos</li>
        </ul>
      </div>

      <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-lg text-sm">
        <h3 className="font-bold text-amber-800 dark:text-amber-300 mb-1">📋 Tarea práctica</h3>
        <ol className="list-decimal list-inside space-y-1 text-amber-700 dark:text-amber-400">
          <li>Crea un diseño en Figma con botones, imágenes y un layout simple.</li>
          <li>Usa uno de los plugins para exportar el diseño a código React.</li>
          <li>Sustituye el contenido de <code>FigmaComponent.tsx</code> con tu propio diseño.</li>
        </ol>
      </div>

      <h2 className="text-xl font-bold mb-4">✏️ Componente exportado desde Figma</h2>
      <FigmaComponent />

      <TestEjercicio4 />
    </div>
  );
};

export default Ejercicio4;
