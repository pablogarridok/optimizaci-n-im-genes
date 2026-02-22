import EjercicioCard from "./tutorial/EjercicioCard";
import MarkdownEditor from "./tutorial/MarkdownEditor";
import TestFinal from "./tutorial/TestFinal";

const ejercicios = [
  {
    id: 1,
    title: "Optimización de Imágenes",
    path: "/ejercicio1",
    description: "Formatos JPEG, PNG, WebP, AVIF y SVG. Comparativa interactiva.",
    icon: "🖼",
  },
  {
    id: 2,
    title: "Lazy Loading",
    path: "/ejercicio2",
    description: "Carga diferida con IntersectionObserver.",
    icon: "⚡",
  },
  {
    id: 3,
    title: "Canvas API",
    path: "/ejercicio3",
    description: "Manipulación de imágenes con filtros en tiempo real.",
    icon: "🎨",
  },
  {
    id: 4,
    title: "Figma a React",
    path: "/ejercicio4",
    description: "Exportación de diseños Figma a componentes React.",
    icon: "✏️",
  },
];

const Ejercicio5 = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Ejercicio 5: Tutorial Interactivo</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Documenta y presenta todos los ejercicios. Escribe tus notas en Markdown y haz el test final.
      </p>

      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">📂 Ejercicios de la práctica</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ejercicios.map((ej) => (
            <EjercicioCard
              key={ej.id}
              title={`Ejercicio ${ej.id}: ${ej.title}`}
              path={ej.path}
              description={ej.description}
              icon={ej.icon}
            />
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold mb-1">📝 Notas del Estudiante</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          Escribe tus explicaciones y reflexiones usando Markdown. Se guardan automáticamente.
          Puedes subir capturas de pantalla de los ejercicios.
        </p>
        <MarkdownEditor />
      </section>

      <section>
        <h2 className="text-xl font-bold mb-4">🏆 Test Final</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Preguntas de todos los ejercicios en orden aleatorio.
        </p>
        <TestFinal />
      </section>
    </div>
  );
};

export default Ejercicio5;
