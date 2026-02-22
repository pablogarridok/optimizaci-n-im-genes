import { useRef, useState } from "react";

const ImageEditor = () => {
  const [image, setImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        setActiveFilter("");
      };
      reader.readAsDataURL(file);
    }
  };

  const applyFilter = (filter: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx || !image) return;

    const img = new Image();
    img.src = image;
    img.onload = () => {
      canvas.width = Math.min(img.width, 600);
      canvas.height = Math.round((img.height / img.width) * canvas.width);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        if (filter === "grayscale") {
          const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
          data[i] = data[i + 1] = data[i + 2] = avg;
        } else if (filter === "invert") {
          data[i] = 255 - data[i];
          data[i + 1] = 255 - data[i + 1];
          data[i + 2] = 255 - data[i + 2];
        } else if (filter === "brightness") {
          const factor = 1.4;
          data[i] = Math.min(255, data[i] * factor);
          data[i + 1] = Math.min(255, data[i + 1] * factor);
          data[i + 2] = Math.min(255, data[i + 2] * factor);
        } else if (filter === "sepia") {
          const r = data[i], g = data[i + 1], b = data[i + 2];
          data[i] = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189);
          data[i + 1] = Math.min(255, r * 0.349 + g * 0.686 + b * 0.168);
          data[i + 2] = Math.min(255, r * 0.272 + g * 0.534 + b * 0.131);
        }
      }
      ctx.putImageData(imageData, 0, 0);
      setActiveFilter(filter);
    };
  };

  const filters = [
    { id: "grayscale", label: "⬛ Escala de grises", color: "bg-gray-500 hover:bg-gray-600" },
    { id: "invert", label: "🔄 Invertir colores", color: "bg-red-500 hover:bg-red-600" },
    { id: "brightness", label: "☀ Brillo", color: "bg-yellow-500 hover:bg-yellow-600" },
    { id: "sepia", label: "🟤 Sépia", color: "bg-amber-700 hover:bg-amber-800" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="mb-1"
        />
        <p className="text-xs text-gray-400">Usa imágenes CC0 (ej: Unsplash, Pexels)</p>
      </div>

      {image && (
        <>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => applyFilter(f.id)}
                className={`${f.color} text-white px-4 py-2 rounded text-sm font-medium transition-colors ${
                  activeFilter === f.id ? "ring-2 ring-offset-2 ring-blue-400" : ""
                }`}
              >
                {f.label}
              </button>
            ))}
            <button
              onClick={() => {
                const img = new Image();
                img.src = image;
                img.onload = () => {
                  const canvas = canvasRef.current;
                  if (!canvas) return;
                  const ctx = canvas.getContext("2d");
                  if (!ctx) return;
                  canvas.width = Math.min(img.width, 600);
                  canvas.height = Math.round((img.height / img.width) * canvas.width);
                  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                  setActiveFilter("");
                };
              }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium"
            >
              🔁 Restablecer
            </button>
          </div>
          <canvas
            ref={canvasRef}
            className="border rounded-lg max-w-full shadow"
          />
          {activeFilter && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Filtro activo: <strong>{activeFilter}</strong>
            </p>
          )}
        </>
      )}

      {!image && (
        <p className="text-gray-400 text-sm italic">Sube una imagen para aplicar filtros.</p>
      )}
    </div>
  );
};

export default ImageEditor;
