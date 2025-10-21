import React from "react";
import { Link } from "react-router";

const Home = () => {
  return (
    <div>
      <h1 className="text-4xl">Home Page</h1>
      <Link to="/toy/1" className="btn btn-link mt-8">
        Test: view details for toy id #1 (Protected)
      </Link>
    </div>
  );
};

export default Home;
