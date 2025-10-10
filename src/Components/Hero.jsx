import React from "react";
import hero from "../assets/hero.png";
import { FaGooglePlay } from "react-icons/fa";
import { IoLogoAppleAppstore } from "react-icons/io5";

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
        <p className="text-[#627382] w-80 pb-5 pt-5 mx-auto visible md:hidden ">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. Our goal is to turn your ideas
          into digital experiences that truly make an impact
        </p>
        <p className="text-[#627382] mx-auto hidden md:block md:visible">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.
        </p>
        <p className="text-[#627382] pb-8 hidden md:block">
          Our goal is to turn your ideas into digital experiences that truly
          make an impact
        </p>
      </div>
      <div className=" pb-8">
        <div className="flex justify-center gap-2" href="">
          <button
            onClick={() =>
              window.open("https://play.google.com/store/apps?hl=en", "_blank")
            }
            className="flex justify-center items-center gap-1 px-5 py-3 border border-gray-300 rounded-md"
          >
            <FaGooglePlay className="text-black text-center" />
            Google Play
          </button>
          <button
            onClick={() =>
              window.open("https://www.apple.com/app-store/", "_blank")
            }
            className="flex justify-center items-center gap-1 px-5 py-3 border border-gray-300 rounded-md"
          >
            <IoLogoAppleAppstore className="text-black text-center text-xl" />
            Google Play
          </button>
        </div>
      </div>
      <div>
        <img
          className="w-80 md:w-150 lg:w-250 mx-auto"
          src={hero}
          alt="hero section"
        />
      </div>
      <div className="p-20  bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white">
        <h2 className="font-bold text-5xl pb-10 text-center">
          Trusted by Millions, Built for You{" "}
        </h2>
        <div className="lg:flex justify-center text-center gap-50">
          <div className="flex flex-col gap-4 ">
            <p>Total Downloads</p>
            <h1 className="font-bold text-6xl">29.6M</h1>
            <p>21% more than last month</p>
            <hr className="lg:hidden" />
          </div>
          <div className="flex flex-col gap-4">
            <p>Total Reviews</p>
            <h1 className="font-bold text-6xl">906K</h1>
            <p>46% more than last month</p>
          </div>
          <div className="flex flex-col gap-4">
            <p>Active Apps</p>
            <h1 className="font-bold text-6xl">132+</h1>
            <p>31 more will Launch</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
