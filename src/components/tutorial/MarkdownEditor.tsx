import { useState, useEffect } from "react";

// Simple markdown renderer (without external dependency issues)
const renderMarkdown = (text: string): string => {
  return text
    .replace(/^### (.+)$/gm, '<h3 class="text-lg font-bold mt-3 mb-1">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="text-xl font-bold mt-4 mb-2">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold mt-4 mb-2">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="bg-gray-200 dark:bg-gray-700 px-1 rounded text-sm">$1</code>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/!\[(.+?)\]\((.+?)\)/g, '<img src="$2" alt="$1" class="max-w-full rounded mt-2 mb-2" />');
};

const MarkdownEditor = () => {
  const [text, setText] = useState<string>(() => {
    return (
      localStorage.getItem("tutorialContent") ||
      `# Mis notas del tutorial

## Ejercicio 1: Optimización de imágenes
Escribe aquí lo que has aprendido...

## Ejercicio 2: Lazy Loading
...

## Ejercicio 3: Canvas API
...`
    );
  });
  const [tab, setTab] = useState<"edit" | "preview">("edit");

  useEffect(() => {
    localStorage.setItem("tutorialContent", text);
  }, [text]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setText((prev) => prev + `\n\n![Imagen subida](${reader.result})`);
      };
      reader.readAsDataURL(file);
    }
  };

  const exportToPDF = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    const lines = doc.splitTextToSize(text, 180);
    doc.setFontSize(11);
    doc.text(lines, 15, 15);
    doc.save("Tutorial_Notas_M9.pdf");
  };

  return (
    <div className="mt-4">
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => setTab("edit")}
          className={`px-4 py-1 rounded text-sm font-medium border ${
            tab === "edit"
              ? "bg-blue-500 text-white border-blue-500"
              : "border-gray-300 dark:border-gray-600 hover:border-blue-400"
          }`}
        >
          ✏️ Editar
        </button>
        <button
          onClick={() => setTab("preview")}
          className={`px-4 py-1 rounded text-sm font-medium border ${
            tab === "preview"
              ? "bg-blue-500 text-white border-blue-500"
              : "border-gray-300 dark:border-gray-600 hover:border-blue-400"
          }`}
        >
          👁 Vista previa
        </button>
      </div>

      {tab === "edit" ? (
        <textarea
          className="w-full h-56 border border-gray-300 dark:border-gray-600 rounded-lg p-3 font-mono text-sm bg-white dark:bg-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escribe tus notas en Markdown..."
        />
      ) : (
        <div
          className="w-full min-h-36 border border-gray-300 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-900 prose dark:prose-invert max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(text) }}
        />
      )}

      <div className="flex flex-wrap gap-2 mt-3">
        <label className="cursor-pointer bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 px-4 py-2 rounded text-sm font-medium transition-colors">
          📷 Subir imagen
          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </label>
        <button
          onClick={exportToPDF}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
        >
          📄 Exportar a PDF
        </button>
        <button
          onClick={() => {
            if (confirm("¿Borrar todas las notas?")) {
              setText("");
              localStorage.removeItem("tutorialContent");
            }
          }}
          className="bg-red-400 hover:bg-red-500 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
        >
          🗑 Limpiar
        </button>
      </div>
      <p className="text-xs text-gray-400 mt-2">
        Las notas se guardan automáticamente en el navegador (localStorage).
      </p>
    </div>
  );
};

export default MarkdownEditor;
