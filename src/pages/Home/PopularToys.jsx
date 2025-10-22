import React, { useEffect, useState } from "react";
import LoadingSpinner from "../../components/LoadingSpinner";
import ToyCard from "../../components/ToyCard";
import useToys from "../../hooks/useToys";

const PopularToys = () => {
  const { toys, loading, error } = useToys();

  const featuredToys = toys.slice(0, 6);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="text-lg text-red-500">
          Failed to load apps: {error.message}
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto my-16">
      <h1 className="text-4xl font-bold text-center mb-10">Popular Toys</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
        {featuredToys.map((toy) => (
          <ToyCard key={toy.toyId} toy={toy} />
        ))}
      </div>
    </div>
  );
};

export default PopularToys;
