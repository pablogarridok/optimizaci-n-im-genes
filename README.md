# M9 - Optimización y Manipulación de Imágenes

Práctica de **M9 - Diseño de Interfaces Web** con React 19 + Vite + Tailwind CSS 4.

## 🚀 Instalación y arranque

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre http://localhost:5173 en el navegador.

## 📦 Estructura del proyecto

```
src/
├── App.tsx                          # Router principal con React.lazy
├── main.tsx
├── index.css                        # @import "tailwindcss"
└── components/
    ├── Navbar.tsx                   # Navegación con ThemeToggle
    ├── Footer.tsx
    ├── ThemeToggle.tsx              # Modo oscuro/claro (localStorage)
    ├── Home.tsx                     # Página de inicio con cards
    ├── Ejercicio1.tsx               # Optimización de imágenes
    ├── ImageOptimizer.tsx           # Tabla comparativa de formatos
    ├── TestEjercicio1.tsx           # Test 10 preguntas formatos
    ├── Ejercicio2.tsx               # Lazy Loading
    ├── LazyImage.tsx                # Componente con IntersectionObserver
    ├── TestEjercicio2.tsx           # Test 5 preguntas Lazy Loading
    ├── Ejercicio3.tsx               # Canvas API
    ├── ImageEditor.tsx              # Editor con filtros (Canvas)
    ├── TestEjercicio3.tsx           # Test 5 preguntas Canvas
    ├── Ejercicio4.tsx               # Figma a React
    ├── FigmaComponent.tsx           # Componente exportado de Figma
    ├── TestEjercicio4.tsx           # Test 5 preguntas Figma
    ├── Ejercicio5.tsx               # Tutorial interactivo
    └── tutorial/
        ├── EjercicioCard.tsx        # Tarjeta de navegación
        ├── MarkdownEditor.tsx       # Editor Markdown + exportar PDF
        └── TestFinal.tsx            # Test final con preguntas aleatorias
```

## 📝 Ejercicios

| # | Título | Descripción |
|---|--------|-------------|
| 1 | Optimización de imágenes | Sube una imagen y compara JPEG, PNG, WebP, AVIF, SVG |
| 2 | Lazy Loading | IntersectionObserver para carga diferida |
| 3 | Canvas API | Filtros en tiempo real (grises, invertir, brillo, sépia) |
| 4 | Figma a React | Componente exportado con plugins de Figma |
| 5 | Tutorial interactivo | Editor Markdown + test final aleatorio |

## ⚙️ Funcionalidades extra implementadas

- **Modo oscuro/claro** con Tailwind dark: y localStorage
- **React.lazy + Suspense** para carga diferida de rutas
- **Exportar notas a PDF** con jsPDF
- **Subida de imágenes** en el editor de notas
- **Test con corrección visual** (verde/rojo) y barra de progreso

## 🖼️ Licencias de imágenes

- Imágenes de [picsum.photos](https://picsum.photos) — dominio público
- SVG creado para la práctica — CC BY 4.0
- Las imágenes que subas tú deben tener licencia CC0 o equivalente

## 🛠️ Tecnologías

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4 (`@tailwindcss/vite`)
- react-router-dom 7
- jsPDF (exportar PDF)
