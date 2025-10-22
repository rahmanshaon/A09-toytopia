import React from "react";

const Gallery = () => {
  const images = [
    "https://i.ibb.co.com/Y4G8g21G/g1.png",
    "https://i.ibb.co.com/RTTgPnr9/g2.png",
    "https://i.ibb.co.com/PngSxpZ/g3.png",
    "https://i.ibb.co.com/qY5tZQ1q/g4.png",
    "https://i.ibb.co.com/hxh2sxwg/g5.png",
    "https://i.ibb.co.com/4wLGnK45/g6.png",
  ];

  return (
    <div className="my-16 container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-700 mb-4">
          A Glimpse into Our Wonderland
        </h2>
        <p className="text-lg text-gray-500 mt-2">
          Explore the vibrant and joyful world of toys we have in store.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((src, index) => (
          <div key={index} data-aos="zoom-in" className="shadow-lg rounded-lg">
            <img
              src={src}
              alt={`Gallery Image ${index + 1}`}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
