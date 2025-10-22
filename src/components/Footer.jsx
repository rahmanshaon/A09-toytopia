import React from "react";
import { Link, NavLink } from "react-router";
import NavLinkLists from "./NavLinkLists";
import logo from "../assets/logo.png";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const activeLinkStyle = {
    color: "#ffffff",
    borderBottom: "2px solid #ffffff",
    paddingBottom: "4px",
    borderRadius: 0,
    fontWeight: 600,
  };

  return (
    <footer className="bg-[#001931] text-gray-300">
      <div className="container mx-auto px-4 py-8">
        {/* Footer Details section */}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-10 items-start gap-6 lg:gap-8 px-4 md:px-8 py-10">
          {/* Logo Section */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start space-y-4 text-center lg:text-left">
            <Link
              to="/"
              className="flex flex-col items-center lg:items-start gap-2 text-xl font-bold mt-4"
            >
              <img src={logo} alt="Logo" className="w-16 md:w-24" />
              <span className="text-white text-2xl md:text-4xl font-black">
                ToyTopia
              </span>
            </Link>
          </div>

          {/* Services Section */}
          <div className="lg:col-span-2 text-center lg:text-left">
            <h6 className="footer-title text-lg font-semibold mb-3">
              Services
            </h6>
            <ul className="flex flex-col gap-3 items-center lg:items-start">
              <NavLinkLists variant="white" />
            </ul>
          </div>

          {/* Legal Section */}
          <div className="lg:col-span-2 text-center lg:text-left">
            <h6 className="footer-title text-lg font-semibold mb-3">Legal</h6>
            <ul className="flex flex-col gap-3 items-center lg:items-start">
              <li className="font-medium">
                <NavLink
                  to="/terms"
                  style={({ isActive }) =>
                    isActive ? activeLinkStyle : undefined
                  }
                >
                  Terms & Conditions
                </NavLink>
              </li>
              <li className="font-medium">
                <NavLink
                  to="/privacy"
                  style={({ isActive }) =>
                    isActive ? activeLinkStyle : undefined
                  }
                >
                  Privacy Policy
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Social Media Section */}
          <div className="lg:col-span-2 text-center lg:text-left">
            <h6 className="footer-title text-lg font-semibold mb-3">
              Social Media
            </h6>
            <div className="flex justify-center lg:justify-start gap-5">
              <a
                href="https://twitter.com"
                target="_blank"
                className="text-2xl hover:text-orange-500 transition-colors"
              >
                <FaTwitter />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                className="text-2xl hover:text-orange-500 transition-colors"
              >
                <FaYoutube />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                className="text-2xl hover:text-orange-500 transition-colors"
              >
                <FaFacebook />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                className="text-2xl hover:text-orange-500 transition-colors"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-6"></div>

        {/* Copyright Section */}
        <div className="text-center">
          <p className="text-sm">
            Copyright &copy; {new Date().getFullYear()} - All right reserved by
            ToyTopia Ltd
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
