import React, { useState } from "react";
import useProducts from "../Hooks/useProducts";
import { Link } from "react-router";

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
          >
            <div className="card bg-base-100 h-77 shadow-sm hover:scale-105 transition ease-in-out">
              <figure className="px-2 py-4 m-4 w-full object-cover ">
                <img src={app.image} alt={app.title} className="rounded-xl" />
              </figure>
              <div className="card-body items-center text-center">
                <h2 className="card-title">{app.title}</h2>
                <div className="flex justify-between gap-30">
                  <div className="flex gap-1">
                    <p>iocn</p>
                    <p>{app.downloads}</p>
                  </div>
                  <div className="flex gap-1">
                    <p>iocn</p>
                    <p>{app.ratingAvg}</p>
                  </div>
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
