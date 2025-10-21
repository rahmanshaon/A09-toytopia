import React from "react";
import { Link } from "react-router";
import NavLinkLists from "./NavLinkLists";

const Footer = () => {
  return (
    <footer className="bg-[#001931] text-gray-300">
      <div className="container mx-auto px-4 py-8">
        {/* Footer Details section */}
        <div className="flex flex-col justify-center items-center space-y-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold mt-4"
          >
            {/* <img
              src={logo}
              alt="Logo"
              className="w-9 h-9 md:w-12 md:h-12"
            /> */}
            <span className="text-white text-2xl md:text-3xl">ToyTopia</span>
          </Link>

          <ul className="menu menu-horizontal px-1 space-x-6">
            <NavLinkLists variant="white" />
          </ul>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-6"></div>

        {/* Copyright Section */}
        <div className="text-center">
          <p className="text-sm">
            Copyright &copy; {new Date().getFullYear()} - All right reserved by
            ToyTopia
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
