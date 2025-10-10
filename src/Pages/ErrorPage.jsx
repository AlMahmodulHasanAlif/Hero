import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Link } from "react-router";
import errorPic from "../assets/error-404.png";

const ErrorPage = () => {
  return (
    <>
      <Navbar />
      <div className="bg-gray-100 p-20">
        <div className=" bg-gray-100 h-70 flex justify-center flex-1">
          <img src={errorPic} alt="" />
        </div>
        <div className="text-center">
          <p className=" font-semibold text-4xl py-3">Oops, page not found!</p>
          <p className=" text-[#627382]">
            The page you are looking for is not available.
          </p>
        </div>
        <div className=" py-3 text-center">
          <Link
            className="btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] px-10"
            to="/"
          >
            Go Back!
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ErrorPage;
