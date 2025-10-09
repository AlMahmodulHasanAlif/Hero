import React, { useState } from "react";
import useProducts from "../Hooks/useProducts";
import { Link } from "react-router";
import { FaDownload } from "react-icons/fa";

const Apps = () => {
  const [search, setSearch] = useState("");
  const { apps, loading, error } = useProducts();
  const term = search.trim().toLocaleLowerCase();
  const searchedApps = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;
  return (
    <div>
      <div className="flex justify-center flex-col items-center pt-15">
        <h1 className="font-bold text-[3rem]">Trending Apps</h1>
        <p className="text-[1.25rem] text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between py-5 items-center px-20">
        <h1 className="text-2xl font-semibold">
          ({searchedApps.length}) Apps Found
        </h1>
        <label>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input"
            type="search"
            placeholder="Seach Apps"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-20 gap-6">
        {searchedApps.map((app) => (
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
              <div className="flex gap-40">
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
    </div>
  );
};

export default Apps;
