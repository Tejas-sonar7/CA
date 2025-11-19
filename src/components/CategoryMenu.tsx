import { services } from "../data/services";
import { Link } from "react-router-dom";

const CategoryMenu = () => {
  const categories = Array.from(new Set(services.map((s) => s.category)));

  return (
    <div className="w-full bg-white py-12 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-semibold text-blue-900 mb-8">
          Browse Service Categories
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/services?category=${encodeURIComponent(category)}`}
              className="
                p-6 rounded-2xl border bg-white shadow-sm
                hover:shadow-xl hover:border-blue-600
                transition-all duration-300
                hover:-translate-y-1
              "
            >
              <h3 className="text-xl font-semibold text-blue-800 mb-2">
                {category}
              </h3>
              <p className="text-gray-600">
                Explore all services under this category.
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryMenu;
