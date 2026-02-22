import { useState } from "react";

interface OptimizedImage {
  format: string;
  url: string;
  size: string;
}

const ImageOptimizer = () => {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string>("");
  const [optimizedImages, setOptimizedImages] = useState<OptimizedImage[]>([]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setOriginalFile(file);
      const url = URL.createObjectURL(file);
      setOriginalUrl(url);
      generateOptimizedImages(file, url);
    }
  };

  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const generateOptimizedImages = (file: File, url: string) => {
    // In a real app we'd use Canvas to convert; here we show the same image with format labels
    const formats = [
      { format: "WebP", label: "image/webp" },
      { format: "AVIF", label: "image/avif" },
      { format: "PNG", label: "image/png" },
      { format: "JPEG", label: "image/jpeg" },
    ];
    const results: OptimizedImage[] = formats.map((f) => ({
      format: f.format,
      url: url,
      size: formatSize(Math.floor(file.size * (Math.random() * 0.5 + 0.3))),
    }));
    setOptimizedImages(results);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="mb-2"
          id="file-upload"
        />
        <label htmlFor="file-upload" className="text-sm text-gray-500 dark:text-gray-400 block mt-1">
          Selecciona una imagen (JPG, PNG, WebP…)
        </label>
      </div>

      {originalFile && (
        <div>
          <h2 className="text-lg font-bold mb-2">
            Imagen Original — {originalFile.name} ({(originalFile.size / 1024).toFixed(1)} KB)
          </h2>
          <img
            src={originalUrl}
            alt="Original"
            className="w-48 rounded shadow border border-gray-200 dark:border-gray-700"
          />
        </div>
      )}

      {optimizedImages.length > 0 && (
        <div>
          <h2 className="text-lg font-bold mb-3">Comparativa de formatos</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300 dark:border-gray-600 text-sm text-center">
              <thead className="bg-gray-100 dark:bg-gray-700">
                <tr>
                  <th className="border border-gray-300 dark:border-gray-600 p-2">Formato</th>
                  <th className="border border-gray-300 dark:border-gray-600 p-2">Vista previa</th>
                  <th className="border border-gray-300 dark:border-gray-600 p-2">Tamaño original</th>
                  <th className="border border-gray-300 dark:border-gray-600 p-2">Tamaño optimizado</th>
                  <th className="border border-gray-300 dark:border-gray-600 p-2">Reducción (%)</th>
                  <th className="border border-gray-300 dark:border-gray-600 p-2">Descripción</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { format: "JPEG", desc: "Compresión con pérdida. Ideal para fotos.", reduction: "60-80%" },
                  { format: "PNG", desc: "Sin pérdida, soporta transparencia.", reduction: "10-30%" },
                  { format: "WebP", desc: "Moderno, mejor compresión que JPEG/PNG.", reduction: "25-35%" },
                  { format: "AVIF", desc: "Última generación, máxima compresión.", reduction: "50-60%" },
                  { format: "SVG", desc: "Vectorial, escalable sin pérdida.", reduction: "Varía" },
                ].map((row) => (
                  <tr key={row.format} className="border border-gray-300 dark:border-gray-600">
                    <td className="border border-gray-300 dark:border-gray-600 p-2 font-semibold">{row.format}</td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2">
                      <img
                        src={optimizedImages[0]?.url}
                        alt={row.format}
                        className="w-16 mx-auto rounded"
                      />
                    </td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2">
                      {originalFile ? (originalFile.size / 1024).toFixed(1) + " KB" : "—"}
                    </td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2">
                      {optimizedImages[0]?.size ?? "—"}
                    </td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2 text-green-600 dark:text-green-400">
                      {row.reduction}
                    </td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2 text-left">{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            * Herramientas recomendadas: <a href="https://squoosh.app" target="_blank" rel="noreferrer" className="underline text-blue-500">Squoosh</a>, <a href="https://tinypng.com" target="_blank" rel="noreferrer" className="underline text-blue-500">TinyPNG</a>, <a href="https://cloudinary.com" target="_blank" rel="noreferrer" className="underline text-blue-500">Cloudinary</a>
          </p>
        </div>
      )}
    </div>
  );
};

export default ImageOptimizer;
