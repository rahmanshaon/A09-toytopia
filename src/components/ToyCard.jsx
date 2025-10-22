import React from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";

const ToyCard = ({ toy }) => {
  const { toyId, pictureURL, toyName, price, rating, availableQuantity } = toy;

  return (
    <div data-aos="fade-up" data-aos-duration="1000" className="card card-compact w-full bg-base-100 shadow-xl">
      <figure className="h-60">
        <img src={pictureURL} alt={toyName} className="object-cover w-full h-full" />
      </figure>
      <div className="card-body">
        <h2 className="card-title justify-center font-bold">{toyName}</h2>
        <div className="flex justify-between items-center my-2">
          <p className="text-lg font-semibold">
            Price: <span className="text-gradient">${price}</span>
          </p>
          <div className="flex items-center gap-1">
            <FaStar className="text-yellow-400" />
            <span className="text-lg">{rating}</span>
          </div>
        </div>
        
        <p className="text-lg font-semibold">
          Available: <span className="text-gradient">{availableQuantity} units</span>
        </p>

        <div className="card-actions justify-end mt-2">
          <Link to={`/toy/${toyId}`} className="btn btn-gradient w-full">
            View More Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ToyCard;
