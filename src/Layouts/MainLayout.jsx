import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router";
import Spinner from "../Components/Spinner";
import useProducts from "../Hooks/useProducts";

const MainLayout = () => {
  const { loading } = useProducts();
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <Spinner show={loading} />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
