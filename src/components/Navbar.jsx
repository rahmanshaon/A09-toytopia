import React from "react";
import { HiMenuAlt1 } from "react-icons/hi";
import NavLinkLists from "./NavLinkLists";
import { Link } from "react-router";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logOut, loading } = useAuth();

  const handleLogOut = () => {
    logOut()
      .then(() => {
        toast.success("Logged out successfully!");
      })
      .catch((error) => toast.error(error));
  };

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

        {/* Right Side: User Login/Logout State */}
        <div className="navbar-end">
          {loading ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : user ? (
            // User info and a logout button
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full" title={user.displayName}>
                  <img src={user.photoURL} alt={user.displayName} />
                </div>
              </label>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow bg-base-100 rounded-box w-52"
              >
                <li>
                  <button
                    onClick={handleLogOut}
                    className="btn btn-gradient text-white"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            // Login button
            <Link to="/login" className="btn btn-gradient text-white">
              Login
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
