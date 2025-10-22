import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet, useLocation } from "react-router";
import LoadingSpinner from "../components/LoadingSpinner";

const MainLayout = () => {
  const location = useLocation();

  const [navigating, setNavigating] = useState(false);
  useEffect(() => {
    setNavigating(true);
    const t = setTimeout(() => setNavigating(false), 500);
    return () => clearTimeout(t);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className=" flex-1">
        {navigating ? <LoadingSpinner /> : <Outlet />}
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
