import { Link } from "react-router-dom";

const EjercicioCard = ({
  title,
  path,
  description,
  icon,
}: {
  title: string;
  path: string;
  description: string;
  icon: string;
}) => {
  return (
    <div className="p-4 border rounded-lg shadow-sm bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{description}</p>
      <Link
        to={path}
        className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
      >
        Ver ejercicio →
      </Link>
    </div>
  );
};

export default EjercicioCard;
