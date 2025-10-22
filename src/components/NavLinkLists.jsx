import React from "react";
import { NavLink } from "react-router";

const NavLinkLists = ({ variant = "gradient" }) => {
  // Gradient active link
  const gradientActiveStyle = {
  background: "linear-gradient(125deg, #FF6A00 0%, #FF8C00 40%, #FFA500 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  borderImage: "linear-gradient(125deg, #FF6A00 0%, #FF8C00 40%, #FFA500 100%) 1",
  borderBottom: "2px solid",
  paddingBottom: "4px",
  fontWeight: 600,
};


  // White active link
  const whiteActiveStyle = {
    color: "#ffffff",
    borderBottom: "2px solid #ffffff",
    paddingBottom: "4px",
    borderRadius: 0,
    fontWeight: 600,
  };

  // Choose which one to use
  const activeLinkStyle =
    variant === "white" ? whiteActiveStyle : gradientActiveStyle;

  return (
    <>
      <li className="font-medium">
        <NavLink
          to="/"
          style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
        >
          Home
        </NavLink>
      </li>

      <li className="font-medium">
        <NavLink
          to="/all-toys"
          style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
        >
          All Toys
        </NavLink>
      </li>

      <li className="font-medium">
        <NavLink
          to="/my-profile"
          style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
        >
          My Profile
        </NavLink>
      </li>

      <li className="font-medium">
        <NavLink
          to="/my-orders"
          style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
        >
          My Orders
        </NavLink>
      </li>
    </>
  );
};

export default NavLinkLists;
