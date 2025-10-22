import React, { useState } from "react";
import { useLoaderData, useParams } from "react-router";
import useToys from "../hooks/useToys";
import LoadingSpinner from "../components/LoadingSpinner";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";
import TryNowModal from "../components/TryNowModal";
import useTitle from "../hooks/useTitle";
import ToyErrorPage from "./ToyErrorPage";

const ToyDetails = () => {
  useTitle("Toy Details");
  const { id } = useParams();
  const { user } = useAuth();
  const { toys, loading, error } = useToys();
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (loading) {
    return <LoadingSpinner message="Loading toy details..." />;
  }

  if (error) {
    return <ToyErrorPage />;
  }

  const numericId = Number(id);

  if (isNaN(numericId)) {
    return <ToyErrorPage />;
  }

  const toy = toys.find((t) => String(t.toyId) === String(id));

  if (!toy) {
    return <ToyErrorPage />;
  }

  const {
    pictureURL,
    toyName,
    sellerName,
    sellerEmail,
    price,
    rating,
    availableQuantity,
    description,
  } = toy;

  const handleTryNowSubmit = (event) => {
    toast.success(`Your trial request for "${toyName}" has been submitted!`);
    setIsModalOpen(false);
  };

  return (
    <div className="my-16 container mx-auto p-6">
      <div className="card lg:card-side bg-base-100 shadow-xl">
        <figure className="lg:w-1/2">
          <img
            src={pictureURL}
            alt={toyName}
            className="w-full h-full object-cover"
          />
        </figure>
        <div className="card-body lg:w-1/2">
          <h2 className="card-title text-4xl font-bold">{toyName}</h2>
          <p className="text-lg mt-4">{description}</p>
          <div className="mt-4 space-y-2 text-gray-700">
            <p>
              <strong>Seller:</strong> {sellerName} ({sellerEmail})
            </p>
            <p>
              <strong>Price:</strong>{" "}
              <span className="text-primary font-semibold">${price}</span>
            </p>
            <p>
              <strong>Rating:</strong> {rating} / 5
            </p>
            <p>
              <strong>Available Quantity:</strong> {availableQuantity}
            </p>
          </div>
          <div className="card-actions justify-end mt-6">
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn btn-gradient"
            >
              Try Now
            </button>
          </div>
        </div>
      </div>

      <TryNowModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleTryNowSubmit}
        toyName={toyName}
        user={user}
      />
    </div>
  );
};

export default ToyDetails;
