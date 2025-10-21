import React from "react";
import { HiMenuAlt1 } from "react-icons/hi";
import NavLinkLists from "./NavLinkLists";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="bg-base-100 shadow-sm sticky top-0 z-50">
      <nav className="navbar container mx-auto px-4">
        {/* Left Side: Logo */}
        <div className="navbar-start">
          {/* Dropdown Menu */}
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              <HiMenuAlt1 className="h-6 w-6" />
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow bg-base-100 rounded-box w-52 space-y-2"
            >
              <NavLinkLists />
            </ul>
          </div>

          {/* Logo and Site Name */}
          <Link to="/" className="flex items-center gap-2 text-xl font-bold">
            {/* <img src={logo} alt="Logo" className="w-8 h-8" /> */}
            <span className="text-gradient">ToyTopia</span>
          </Link>
        </div>

        {/* Center: Large Screen Navigation */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 space-x-6">
            <NavLinkLists variant="gradient" />
          </ul>
        </div>

        {/* Right Side: Contribute Button */}
        <div className="navbar-end">
          <Link to="/login" className="btn text-white btn-gradient">
            Login
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
