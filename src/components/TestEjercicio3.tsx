import { useState } from "react";

const questions = [
  {
    question: "¿Qué API de JavaScript permite manipular imágenes en un canvas?",
    options: ["WebGL", "Canvas API", "Intersection Observer"],
    answer: "Canvas API",
  },
  {
    question: "¿Cuál de estos métodos obtiene los datos de píxeles de una imagen en Canvas?",
    options: ["getContext()", "getImageData()", "setTimeout()"],
    answer: "getImageData()",
  },
  {
    question: "¿Qué método se usa para obtener el contexto 2D de un canvas?",
    options: ["canvas.get2D()", 'canvas.getContext("2d")', "canvas.draw()"],
    answer: 'canvas.getContext("2d")',
  },
  {
    question: "Para aplicar escala de grises, ¿qué operación se hace con los canales RGB?",
    options: [
      "Se multiplica cada canal por 255",
      "Se calcula la media de R, G, B y se asigna a los tres",
      "Se elimina el canal verde",
    ],
    answer: "Se calcula la media de R, G, B y se asigna a los tres",
  },
  {
    question: "¿Qué método escribe los datos de píxeles modificados de vuelta al canvas?",
    options: ["ctx.setImageData()", "ctx.putImageData()", "ctx.drawData()"],
    answer: "ctx.putImageData()",
  },
];

const TestEjercicio3 = () => {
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

  return (
    <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800 mt-6">
      <h2 className="text-xl font-bold mb-4">📝 Test de Canvas API (Ejercicio 3)</h2>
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
                if (opt === q.answer) btnClass += "bg-green-500 text-white border-green-500";
                else if (selectedAnswers[i] === opt)
                  btnClass += "bg-red-400 text-white border-red-400";
                else
                  btnClass +=
                    "bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-500 opacity-60";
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
          Verificar respuestas
        </button>
      ) : (
        <div className="mt-4">
          <p className="text-lg font-bold mb-3">
            Resultado: {correct} / {questions.length} correctas
          </p>
          <button onClick={reset} className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded font-medium">
            Reintentar
          </button>
        </div>
      )}
    </div>
  );
};

export default TestEjercicio3;
