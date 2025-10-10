import React from "react";
import hero from "../assets/hero.png";

const Hero = () => {
  return (
    <div>
      <div className="text-center lg: mx-auto pt-15 ">
        <h1 className="font-bold text-7xl">We Build</h1>
        <h1 className="font-bold text-7xl pb-4">
          <span className="text-transparent bg-clip-text decoration-[#9F62F2] bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
            Productive
          </span>{" "}
          Apps
        </h1>
        <p className="text-[#627382]">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.
        </p>
        <p className="text-[#627382] pb-8">
          Our goal is to turn your ideas into digital experiences that truly
          make an impact
        </p>
      </div>
      <div className=" text-center pb-8">
        <a href="">Google Play</a>
        <a href="">App Store</a>
      </div>
      <div>
        <img
          className="w-80 md:w-150 lg:w-250 mx-auto"
          src={hero}
          alt="hero section"
        />
      </div>
    </div>
  );
};

export default Hero;
