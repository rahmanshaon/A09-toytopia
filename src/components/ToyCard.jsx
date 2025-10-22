import React from "react";
import { Link } from "react-router";

const ToyCard = ({ toy }) => {
  const { toyId, pictureURL, toyName, price, rating } = toy;

  return (
    <div data-aos="fade-up" className="card card-compact w-96 bg-base-100 shadow-xl">
      <figure className="h-60">
        <img
          src={pictureURL}
          alt={toyName}
          className="object-cover w-full h-full"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{toyName}</h2>
        <div className="flex justify-between items-center my-2">
          <p className="text-lg font-semibold">
            Price: <span className="text-primary">${price}</span>
          </p>
          <p className="text-lg">Rating: {rating}</p>
        </div>
        <div className="card-actions">
          <Link to={`/toy/${toyId}`} className="btn btn-gradient w-full">
            View More Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ToyCard;
