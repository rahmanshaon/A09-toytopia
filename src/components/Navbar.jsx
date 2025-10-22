import React from "react";
import { HiMenuAlt1 } from "react-icons/hi";
import NavLinkLists from "./NavLinkLists";
import { Link } from "react-router";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";
import logo from "../assets/logo.png";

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
    <div className="bg-base-100 shadow-lg sticky top-0 z-50">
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
            <img src={logo} alt="Logo" className="w-14 md:w-20" />
            <span className="text-gradient text-2xl md:text-3xl font-black">
              ToyTopia
            </span>
          </Link>
        </div>

        {/* Center: Large Screen Navigation */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 space-x-6">
            <NavLinkLists variant="gradient" />
          </ul>
        </div>

        {/* Right Side: User Login/Logout State */}
        <div className="navbar-end flex items-center gap-4">
          {loading ? (
            <span className="loading loading-bars loading-sm text-orange-500"></span>
          ) : user ? (
            <>
              {/* Desktop: Avatar + Logout button */}
              <div className="hidden md:flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-full ring ring-orange-500 ring-offset-base-100 ring-offset-2 overflow-hidden"
                  title={user.displayName}
                >
                  <img
                    src={user.photoURL}
                    alt={user.displayName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={handleLogOut}
                  className="btn btn-gradient text-white font-semibold text-lg"
                >
                  Logout
                </button>
              </div>

              {/* Mobile: Avatar with dropdown */}
              <div className="dropdown dropdown-end md:hidden">
                <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                  <div
                    className="w-10 h-10 rounded-full overflow-hidden"
                    title={user.displayName}
                  >
                    <img
                      src={user.photoURL}
                      alt={user.displayName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </label>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content mt-3 z-50 p-2 shadow bg-base-100 rounded-box w-36"
                >
                  <li>
                    <button
                      onClick={handleLogOut}
                      className="btn btn-gradient text-white w-full"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            // Login button
            <Link
              to="/login"
              className="btn btn-gradient text-white font-semibold text-lg"
            >
              Login
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
