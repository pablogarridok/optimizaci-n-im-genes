import { useState } from "react";

const questions = [
  {
    question: "¿Cuál de estos formatos soporta transparencia?",
    options: ["JPEG", "PNG", "WebP", "AVIF"],
    answer: "PNG",
  },
  {
    question: "¿Qué formato es más eficiente (mejor compresión) para imágenes en la web?",
    options: ["PNG", "JPEG", "WebP", "AVIF"],
    answer: "AVIF",
  },
  {
    question: "¿Qué significa 'compresión con pérdida'?",
    options: [
      "La imagen pierde color",
      "Se elimina información de la imagen para reducir el tamaño",
      "El archivo se corrompe",
      "La imagen se redimensiona",
    ],
    answer: "Se elimina información de la imagen para reducir el tamaño",
  },
  {
    question: "¿Qué formato es ideal para gráficos vectoriales escalables?",
    options: ["JPEG", "PNG", "SVG", "WebP"],
    answer: "SVG",
  },
  {
    question: "¿Cuál es la principal ventaja de WebP sobre JPEG?",
    options: [
      "Soporta animaciones únicamente",
      "Mejor compresión manteniendo calidad similar",
      "Es más antiguo",
      "Solo funciona en Firefox",
    ],
    answer: "Mejor compresión manteniendo calidad similar",
  },
  {
    question: "¿Qué herramienta online permite comparar la calidad de imágenes en diferentes formatos?",
    options: ["Figma", "Squoosh", "VSCode", "Webpack"],
    answer: "Squoosh",
  },
  {
    question: "¿Qué formato NO soporta transparencia (canal alfa)?",
    options: ["PNG", "WebP", "AVIF", "JPEG"],
    answer: "JPEG",
  },
  {
    question: "¿Qué significa 'compresión sin pérdida'?",
    options: [
      "No se puede comprimir la imagen",
      "Se reduce el tamaño sin perder información de la imagen",
      "La imagen pierde resolución",
      "El archivo se guarda sin extensión",
    ],
    answer: "Se reduce el tamaño sin perder información de la imagen",
  },
  {
    question: "¿Para qué tipo de imágenes es más adecuado el formato JPEG?",
    options: ["Iconos y logos", "Fotografías", "Animaciones", "Gráficos vectoriales"],
    answer: "Fotografías",
  },
  {
    question: "¿Qué formato de imagen está basado en XML?",
    options: ["PNG", "WebP", "SVG", "AVIF"],
    answer: "SVG",
  },
];

const TestEjercicio1 = () => {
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

  const checkAnswers = () => {
    setChecked(true);
  };

  const reset = () => {
    setSelectedAnswers(Array(questions.length).fill(""));
    setChecked(false);
  };

  const correct = selectedAnswers.filter((ans, i) => ans === questions[i].answer).length;

  return (
    <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800 mt-6">
      <h2 className="text-xl font-bold mb-4">📝 Test de Conocimientos (Ejercicio 1)</h2>
      {questions.map((q, i) => (
        <div key={i} className="mb-5">
          <p className="font-semibold mb-2">
            {i + 1}. {q.question}
          </p>
          <div className="flex flex-wrap gap-2">
            {q.options.map((opt) => {
              let btnClass =
                "px-4 py-2 rounded text-sm border transition-colors cursor-pointer ";
              if (!checked) {
                btnClass +=
                  selectedAnswers[i] === opt
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-500 hover:border-blue-400";
              } else {
                if (opt === q.answer) {
                  btnClass += "bg-green-500 text-white border-green-500";
                } else if (selectedAnswers[i] === opt && opt !== q.answer) {
                  btnClass += "bg-red-400 text-white border-red-400";
                } else {
                  btnClass += "bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-500 opacity-60";
                }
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
          onClick={checkAnswers}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 mt-2 rounded font-medium"
        >
          Verificar respuestas
        </button>
      ) : (
        <div className="mt-4">
          <p className="text-lg font-bold mb-3">
            Resultado: {correct} / {questions.length} correctas
            {correct === questions.length ? " 🎉" : correct >= questions.length / 2 ? " 👍" : " 📖"}
          </p>
          <button
            onClick={reset}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded font-medium"
          >
            Reintentar
          </button>
        </div>
      )}
    </div>
  );
};

export default TestEjercicio1;
