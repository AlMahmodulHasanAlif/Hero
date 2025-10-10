import React from "react";
import useProducts from "../Hooks/useProducts";
import { Link } from "react-router-dom";
import { FaDownload } from "react-icons/fa";
import Hero from "../Components/Hero";

const Home = () => {
  const { apps, loading, error } = useProducts();
  const featuredApps = apps.slice(0, 8);
  return (
    <div className="bg-gray-100">
      <Hero />
      <div className="flex justify-center flex-col items-center pt-10">
        <h1 className="font-bold text-[3rem]">Trending Apps</h1>
        <p className="text-[1.25rem] text-[#627382] w-80 lg:w-full text-center">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 pt-15 px-20 gap-6 pb-10">
        {featuredApps.map((app) => (
          <Link
            key={app.id}
            to={`/appDetails/ ${app.id}`}
            className="card bg-base-100 shadow-sm hover:scale-105 transition ease-in-out"
          >
            <figure className="object-cover rounded-2xl p-4 pb-0">
              <img
                src={app.image}
                alt={app.title}
                className="rounded-xl h-65 w-70"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">{app.title}</h2>
              <div className="flex gap-40 max-w-sm">
                <div className="flex gap-1 items-center bg-[#F1F5E8] text-[#00D390] py-1.5 px-2 rounded-sm">
                  <FaDownload />
                  <p>{app.downloads}</p>
                </div>
                <div className="flex gap-1 items-center bg-[#FFF0E1] text-[#FF8811] py-1.5 px-2 rounded-sm">
                  <span>⭐</span>
                  <p className=""> {app.ratingAvg}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="flex justify-center pb-15">
        <Link
          className="flex justify-center bg-gradient-to-r from-[#632EE3] to-[#9F62F2] px-8 py-3 rounded-sm text-white"
          to="/apps"
        >
          Show All
        </Link>
      </div>
    </div>
  );
};

export default Home;
