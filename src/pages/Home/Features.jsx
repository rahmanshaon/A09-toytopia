import React from "react";
import {
  FaHeadset,
  FaShieldAlt,
  FaShippingFast,
  FaTruck,
} from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaShippingFast />,
      title: "FAST SHIPPING",
      subtitle: "Fast shipping",
    },
    {
      icon: <FaShieldAlt />,
      title: "ONLINE PAYMENT",
      subtitle: "Payment Methods",
    },
    {
      icon: <FaHeadset />,
      title: "SUPPORT 24/7",
      subtitle: "Unlimited Help Desk",
    },
    {
      icon: <FaTruck />,
      title: "ON TIME DELIVERY",
      subtitle: "On Time Delivery",
    },
  ];

  return (
    <div className="my-16 container mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="flex flex-col items-center text-center p-4"
          >
            <div className="text-5xl text-gray-700 mb-4">{feature.icon}</div>
            <h3 className="text-lg text-gray-700  font-bold tracking-wider">
              {feature.title}
            </h3>
            <p className="text-gray-500 mt-1">{feature.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
