import { useState, useMemo } from "react";

const allQuestions = [
  // Ej1
  { question: "¿Cuál formato soporta transparencia (canal alfa)?", options: ["JPEG", "PNG", "WebP", "AVIF"], answer: "PNG" },
  { question: "¿Qué formato es ideal para gráficos vectoriales?", options: ["JPEG", "PNG", "SVG", "WebP"], answer: "SVG" },
  { question: "¿Qué significa 'compresión con pérdida'?", options: ["La imagen pierde color", "Se elimina información para reducir tamaño", "El archivo se corrompe", "La imagen se redimensiona"], answer: "Se elimina información para reducir tamaño" },
  { question: "¿Cuál es el formato más reciente con mayor compresión?", options: ["JPEG", "PNG", "WebP", "AVIF"], answer: "AVIF" },
  { question: "¿Qué herramienta permite comparar imágenes en diferentes formatos?", options: ["Figma", "Squoosh", "VSCode", "Webpack"], answer: "Squoosh" },
  // Ej2
  { question: "¿Qué hace Lazy Loading?", options: ["Carga todas las imágenes", "Carga imágenes solo cuando son visibles", "Reduce calidad"], answer: "Carga imágenes solo cuando son visibles" },
  { question: "¿Qué API detecta la visibilidad de elementos en pantalla?", options: ["Fetch API", "Intersection Observer", "Canvas API"], answer: "Intersection Observer" },
  { question: "¿Qué atributo HTML5 activa Lazy Loading sin JavaScript?", options: ['loading="lazy"', 'defer="lazy"', 'async="true"'], answer: 'loading="lazy"' },
  // Ej3
  { question: "¿Qué API permite manipular imágenes con JavaScript en el navegador?", options: ["WebGL", "Canvas API", "Intersection Observer"], answer: "Canvas API" },
  { question: "¿Qué método obtiene datos de píxeles de un canvas?", options: ["getContext()", "getImageData()", "setTimeout()"], answer: "getImageData()" },
  { question: "¿Cómo se aplica escala de grises con Canvas?", options: ["Se multiplica por 255", "Se calcula la media de R, G, B", "Se elimina el canal verde"], answer: "Se calcula la media de R, G, B" },
  // Ej4
  { question: "¿Qué formato es ideal para exportar iconos desde Figma?", options: ["JPEG", "PNG", "SVG"], answer: "SVG" },
  { question: "¿Qué plugin de Figma genera código React?", options: ["Tailwind CSS for Figma", "Anima for Figma", "SVG Export"], answer: "Anima for Figma" },
  { question: "¿Qué ventaja tiene un SVG frente a un PNG?", options: ["Menor compatibilidad", "Escalable sin pérdida de calidad", "Más pequeño siempre"], answer: "Escalable sin pérdida de calidad" },
];

// Fisher-Yates shuffle
const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const TestFinal = () => {
  const questions = useMemo(() => shuffle(allQuestions), []);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>(
    Array(questions.length).fill("")
  );
  const [checked, setChecked] = useState(false);

  const handleSelect = (index: number, option: string) => {
    if (checked) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[index] = option;
    setSelectedAnswers(newAnswers);
  };

  const reset = () => {
    setSelectedAnswers(Array(questions.length).fill(""));
    setChecked(false);
  };

  const correct = selectedAnswers.filter((ans, i) => ans === questions[i].answer).length;
  const pct = Math.round((correct / questions.length) * 100);

  return (
    <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
      <h2 className="text-xl font-bold mb-1">🏆 Test Final (todas las preguntas)</h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Las preguntas se muestran en orden aleatorio. Cubre todos los ejercicios de la práctica.
      </p>

      {questions.map((q, i) => (
        <div key={i} className="mb-5">
          <p className="font-semibold mb-2">
            {i + 1}. {q.question}
          </p>
          <div className="flex flex-wrap gap-2">
            {q.options.map((opt) => {
              let btnClass = "px-4 py-2 rounded text-sm border transition-colors cursor-pointer ";
              if (!checked) {
                btnClass +=
                  selectedAnswers[i] === opt
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-500 hover:border-blue-400";
              } else {
                if (opt === q.answer) btnClass += "bg-green-500 text-white border-green-500";
                else if (selectedAnswers[i] === opt)
                  btnClass += "bg-red-400 text-white border-red-400";
                else
                  btnClass +=
                    "bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-500 opacity-50";
              }
              return (
                <button key={opt} className={btnClass} onClick={() => handleSelect(i, opt)}>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {!checked ? (
        <button
          onClick={() => setChecked(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 mt-2 rounded font-medium"
        >
          ✅ Verificar respuestas
        </button>
      ) : (
        <div className="mt-4 p-4 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
          <p className="text-2xl font-bold mb-1">
            {pct >= 80 ? "🎉" : pct >= 50 ? "👍" : "📖"} {correct} / {questions.length} correctas ({pct}%)
          </p>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-3">
            <div
              className={`h-3 rounded-full transition-all ${
                pct >= 80 ? "bg-green-500" : pct >= 50 ? "bg-yellow-400" : "bg-red-400"
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <button
            onClick={reset}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded font-medium"
          >
            🔁 Reintentar (nuevo orden)
          </button>
        </div>
      )}
    </div>
  );
};

export default TestFinal;
