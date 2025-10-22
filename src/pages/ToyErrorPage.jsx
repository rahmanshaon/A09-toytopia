import React from "react";
import { Link } from "react-router";

const ToyErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-8">
      <img
        src="https://i.ibb.co.com/zHQtqY0Y/details-error.png"
        alt="App Not Found"
        className="w-full max-w-xs sm:max-w-sm mb-8 drop-shadow-md"
      />

      <h1 className="text-3xl md:text-4xl font-bold text-gray-700 uppercase tracking-wider">
        Oops!! Toy Not Found
      </h1>

      <p className="text-gray-500 mt-4 text-base md:text-lg max-w-lg">
        The toy you're looking for could not be found in our system. Please try
        another one or go back to explore more toys.
      </p>

      <Link to="/all-toys" className="btn btn-gradient mt-8 px-10 text-lg ">
        Go Back !
      </Link>
    </div>
  );
};

export default ToyErrorPage;
