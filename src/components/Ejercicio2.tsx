import LazyImage from "./LazyImage";
import TestEjercicio2 from "./TestEjercicio2";

const images = [
  { src: "https://picsum.photos/seed/forest/600/400", alt: "Imagen 1 - Naturaleza (CC0)" },
  { src: "https://picsum.photos/seed/city/600/400", alt: "Imagen 2 - Ciudad (CC0)" },
  { src: "https://picsum.photos/seed/mountain/600/400", alt: "Imagen 3 - Montaña (CC0)" },
  { src: "https://picsum.photos/seed/ocean/600/400", alt: "Imagen 4 - Océano (CC0)" },
  { src: "https://picsum.photos/seed/sky/600/400", alt: "Imagen 5 - Cielo (CC0)" },
  { src: "https://picsum.photos/seed/flower/600/400", alt: "Imagen 6 - Flor (CC0)" },
];

const Ejercicio2 = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Ejercicio 2: Lazy Loading en Imágenes</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        Las imágenes de abajo solo se cargan cuando entran en el área visible de la pantalla.
        Observa los indicadores de estado mientras haces scroll.
      </p>

      <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-700 text-sm">
        <h2 className="font-bold mb-2">📌 Conceptos clave</h2>
        <ul className="list-disc list-inside space-y-1 text-blue-700 dark:text-blue-300">
          <li><strong>Lazy Loading</strong>: retrasa la carga hasta que el elemento sea visible.</li>
          <li><strong>IntersectionObserver</strong>: API que detecta visibilidad de elementos.</li>
          <li>Parámetro <code>threshold: 0.1</code> → carga cuando el 10% es visible.</li>
        </ul>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          🖼 Imágenes de <a href="https://picsum.photos" target="_blank" rel="noreferrer" className="underline text-blue-500">picsum.photos</a> — dominio público / CC0.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((img, index) => (
          <LazyImage key={index} src={img.src} alt={img.alt} />
        ))}
      </div>

      <TestEjercicio2 />
    </div>
  );
};

export default Ejercicio2;
