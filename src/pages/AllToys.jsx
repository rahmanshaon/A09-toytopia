import React, { useEffect, useState } from "react";
import useToys from "../hooks/useToys";
import LoadingSpinner from "../components/LoadingSpinner";
import ToyCard from "../components/ToyCard";
import useTitle from "../hooks/useTitle";

const AllToys = () => {
  useTitle("All Toys");
  const { toys, loading, error } = useToys();
  const [activeCategory, setActiveCategory] = useState("Show All");
  const [filteredToys, setFilteredToys] = useState([]);

  useEffect(() => {
    if (toys.length > 0) {
      if (activeCategory === "Show All") {
        setFilteredToys(toys);
      } else {
        const filtered = toys.filter(
          (toy) => toy.subCategory === activeCategory
        );
        setFilteredToys(filtered);
      }
    }
  }, [toys, activeCategory]);

  if (loading) {
    return <LoadingSpinner message="Loading all toys..." />;
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="text-lg text-red-500">
          Failed to load toys: {error.message}
        </p>
      </div>
    );
  }

  const categories = [...new Set(toys.map((toy) => toy.subCategory))];

  return (
    <div className="my-16 container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-700 mb-4">
          Our All Toys
        </h2>
        <p className="text-lg text-gray-500 mt-2">
          Find the perfect toy by exploring our categories.
        </p>
      </div>

      <div className="flex justify-center items-center gap-4 mb-8 flex-wrap">
        <button
          onClick={() => setActiveCategory("Show All")}
          className={`btn ${
            activeCategory === "Show All" ? "btn-gradient" : "btn-ghost"
          }`}
        >
          Show All
        </button>

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`btn ${
              activeCategory === category ? "btn-gradient" : "btn-ghost"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* THIS IS THE CORRECTED LINE */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 p-10 justify-items-center">
        {filteredToys.map((toy) => (
          <ToyCard key={toy.toyId} toy={toy} />
        ))}
      </div>
    </div>
  );
};

export default AllToys;
