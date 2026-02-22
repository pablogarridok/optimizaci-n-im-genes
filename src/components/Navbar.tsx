import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 dark:bg-blue-900 p-4 text-white shadow-md">
      <div className="container mx-auto flex flex-wrap justify-between items-center gap-2">
        <h1 className="text-xl font-bold">🖼 Optimización de Imágenes</h1>
        <div className="flex flex-wrap gap-2 items-center text-sm">
          <Link className="hover:underline px-2 py-1 rounded hover:bg-blue-700" to="/">Inicio</Link>
          <Link className="hover:underline px-2 py-1 rounded hover:bg-blue-700" to="/ejercicio1">Ej. 1</Link>
          <Link className="hover:underline px-2 py-1 rounded hover:bg-blue-700" to="/ejercicio2">Ej. 2</Link>
          <Link className="hover:underline px-2 py-1 rounded hover:bg-blue-700" to="/ejercicio3">Ej. 3</Link>
          <Link className="hover:underline px-2 py-1 rounded hover:bg-blue-700" to="/ejercicio4">Ej. 4</Link>
          <Link className="hover:underline px-2 py-1 rounded hover:bg-blue-700" to="/ejercicio5">Ej. 5</Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
