import { useLocation } from "react-router-dom";
import CategoryMenu from "./CategoryMenu";
import CardGrid from "./CardGrid";
import { services } from "../data/services";

export default function AllServices() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const selectedCategory = params.get("category");

  const filtered = selectedCategory
    ? services.filter((s) => s.category === selectedCategory)
    : services;

  return (
    <div className="pt-28 pb-24 min-h-screen bg-gradient-to-b from-white to-slate-100">

      <CategoryMenu />

      <div className="max-w-7xl mx-auto px-6 mt-14">
        <h2 className="text-3xl font-bold text-slate-900 mb-8">
          {selectedCategory ? (
            <>
              Services under{" "}
              <span className="text-blue-700">{selectedCategory}</span>
            </>
          ) : (
            "All Professional Services"
          )}
        </h2>

        <CardGrid items={filtered} />
      </div>
    </div>
  );
}
