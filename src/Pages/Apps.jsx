import React, { useEffect, useState } from "react";
import useProducts from "../Hooks/useProducts";
import { Link } from "react-router";
import { FaDownload } from "react-icons/fa";
import noApp from "../assets/App-Error.png";
import gridSpinner from "../Components/GridSpinner";
import GridSpinner from "../Components/GridSpinner";

const Apps = () => {
  const [searching, setSearching] = useState(false);
  const [search, setSearch] = useState("");
  const { apps, loading, error } = useProducts();
  const term = search.trim().toLocaleLowerCase();

  useEffect(() => {
    if (search.trim() === "") {
      setSearching(false);
      return;
    }
    setSearching(true);
    const timer = setTimeout(() => setSearching(false), 800);
    return () => clearTimeout(timer);
  }, [search]);

  const searchedApps = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;

  if (searchedApps.length < 1) {
    return (
      <div className="text-center bg-gray-100  ">
        <div className="flex justify-center flex-col items-center pt-7">
          <h1 className="font-bold text-[3rem] w-70 text-center md:w-full">
            Our All Applications
          </h1>
          <p className="text-[1.25rem] text-[#627382] w-70 text-center md:w-full">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
        </div>
        <div className="lg:flex justify-between py-5 items-center px-20 ">
          <h1 className="text-2xl font-semibold pb-4 md-pb-0">
            ({searchedApps.length}) Apps Found
          </h1>
          <label className="w-full max-w-xs">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input"
              type="search"
              placeholder="🔍 Seach Apps"
            />
          </label>
        </div>
        <div className=" bg-gray-100 h-70 flex justify-center">
          <img src={noApp} alt="" />
        </div>
        <div className="px-20">
          <p className=" font-semibold text-4xl py-3">OPPS!! APP NOT FOUND</p>
          <p className=" text-[#627382]">
            The App you are requesting is not found on our system. please try
            another apps
          </p>
        </div>
        <div className="pb-10 py-3">
          {" "}
          <Link
            className="btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] px-10"
            to="/"
          >
            Go Back!
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100">
      <div className="flex justify-center flex-col items-center pt-7">
        <h1 className="font-bold text-[3rem] w-70 text-center md:w-full">
          Our All Applications
        </h1>
        <p className="text-[1.25rem] text-[#627382] w-70 text-center md:w-full">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div className="flex justify-between py-5 items-center px-20 pb-0">
        <h1 className="text-2xl font-semibold">
          ({searchedApps.length}) Apps Found
        </h1>
        <label className="w-full max-w-xs">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input"
            type="search"
            placeholder="🔍 Seach Apps"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-20 pt-10 gap-6">
        {loading || searching ? (
          <div className="col-span-full flex justify-center items-center h-64">
            <GridSpinner show={true} />
          </div>
        ) : (
          searchedApps.map((app) => (
            <Link
              key={app.id}
              to={`/appDetails/${app.id}`}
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
          ))
        )}
      </div>
    </div>
  );
};

export default Apps;
