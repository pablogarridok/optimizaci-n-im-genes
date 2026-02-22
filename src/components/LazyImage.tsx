import { useEffect, useRef, useState } from "react";

const LazyImage = ({ src, alt }: { src: string; alt: string }) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (imgRef.current) observer.observe(imgRef.current);

    return () => {
      if (imgRef.current) observer.unobserve(imgRef.current);
    };
  }, []);

  return (
    <div className="relative">
      {!isVisible && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse flex items-center justify-center">
          <span className="text-gray-400 text-sm">Esperando visibilidad…</span>
        </div>
      )}
      <img
        ref={imgRef}
        src={isVisible ? src : ""}
        data-src={src}
        alt={alt}
        className={`w-full h-48 object-cover rounded-lg shadow-md transition-opacity duration-700 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />
      <p className="text-xs text-center mt-1 text-gray-500">
        {isVisible ? "✅ Cargada" : "⏳ Pendiente"}
      </p>
    </div>
  );
};

export default LazyImage;
