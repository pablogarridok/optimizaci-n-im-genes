import { Link } from "react-router-dom";

const ejercicios = [
  {
    num: 1,
    title: "Optimización de Imágenes",
    desc: "Compara formatos JPEG, PNG, WebP, AVIF y SVG. Sube una imagen y convierte entre formatos.",
    path: "/ejercicio1",
    icon: "🖼",
  },
  {
    num: 2,
    title: "Lazy Loading",
    desc: "Implementa carga diferida de imágenes con Intersection Observer para mejorar el rendimiento.",
    path: "/ejercicio2",
    icon: "⚡",
  },
  {
    num: 3,
    title: "Canvas API",
    desc: "Manipula imágenes en tiempo real aplicando filtros (escala de grises, inversión) con Canvas.",
    path: "/ejercicio3",
    icon: "🎨",
  },
  {
    num: 4,
    title: "Figma a React",
    desc: "Exporta diseños de Figma en SVG/PNG/JSX e intégralos como componentes reutilizables.",
    path: "/ejercicio4",
    icon: "✏️",
  },
  {
    num: 5,
    title: "Tutorial Interactivo",
    desc: "Documenta y presenta todos los ejercicios con un editor Markdown y test final.",
    path: "/ejercicio5",
    icon: "📚",
  },
];

const Home = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-3">
          🖼 Práctica: Optimización y Manipulación de Imágenes
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          M9 – Diseño de Interfaces Web · React 19 + Vite + Tailwind CSS 4
        </p>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Aprende a optimizar imágenes, aplicar Lazy Loading y manipularlas con Canvas en React.
        </p>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-lg p-4 mb-8">
        <p className="font-semibold text-yellow-800 dark:text-yellow-200">
          ⚠️ Importante: Cada imagen creada o utilizada debe tener su licencia correspondiente (CC0, dominio público, etc.)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ejercicios.map((ej) => (
          <div
            key={ej.num}
            className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-gray-800"
          >
            <div className="text-3xl mb-2">{ej.icon}</div>
            <h2 className="text-lg font-bold mb-1">
              Ejercicio {ej.num}: {ej.title}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{ej.desc}</p>
            <Link
              to={ej.path}
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
            >
              Ir al ejercicio →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
