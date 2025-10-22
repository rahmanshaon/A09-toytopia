import React, { useEffect, useState } from "react";
import LoadingSpinner from "../../components/LoadingSpinner";
import ToyCard from "../../components/ToyCard";
import useToys from "../../hooks/useToys";
import { Link } from "react-router";

const PopularToys = () => {
  const { toys, loading, error } = useToys();

  const featuredToys = toys.slice(0, 6);

  if (loading) {
    return <LoadingSpinner message="Loading popular toys..." />;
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

  return (
    <div className="container mx-auto my-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-700 mb-10">
        Our Popular Toys
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 p-10 justify-items-center">
        {featuredToys.map((toy) => (
          <ToyCard key={toy.toyId} toy={toy} />
        ))}
      </div>

      <div className="flex justify-center items-center mt-12 mb-20">
        <Link to="/all-toys" className="btn btn-gradient px-20 py-5 text-lg">
          View All Toys
        </Link>
      </div>
    </div>
  );
};

export default PopularToys;
