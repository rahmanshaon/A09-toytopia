import React from "react";
import PopularToys from "./PopularToys";
import Banner from "./Banner/Banner";
import Features from "./Features";
import Newsletter from "./Newsletter";
import useTitle from "../../hooks/useTitle";
import Gallery from "./Gallery";

const Home = () => {
  useTitle("Home");
  return (
    <div>
      <Banner />
      <Features />
      <PopularToys />
      <Gallery />
      <Newsletter />
    </div>
  );
};

export default Home;
