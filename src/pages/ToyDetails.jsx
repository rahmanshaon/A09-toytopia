import React from "react";
import { useLoaderData, useParams } from "react-router";

const ToyDetails = () => {
  const allToys = useLoaderData();
  const { id } = useParams();

  const toy = allToys.find((t) => t.toyId == id);
  console.log(`ToyDetails: Found toy for id ${id}:`, toy);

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
  return (
    <div className="p-6">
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
            <button className="btn btn-gradient text-white">Try Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToyDetails;
