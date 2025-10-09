import React from "react";
import useProducts from "../Hooks/useProducts";
import { Link } from "react-router-dom";

const Home = () => {
  const { apps, loading, error } = useProducts();
  const featuredApps = apps.slice(0, 8);
  return (
    <div className="bg-gray-100">
      <div className="flex justify-center flex-col items-center pt-15">
        <h1 className="font-bold text-[3rem]">Trending Apps</h1>
        <p className="text-[1.25rem] text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-20 gap-6">
        {featuredApps.map((app) => (
          <Link
            key={app.id}
            to={`/appDetails/ ${app.id}`}
            className="card bg-base-100 h-77 shadow-sm hover:scale-105 transition ease-in-out"
          >
            <figure className="m-4 bg-gray-100 object-cover ">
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
          </Link>
        ))}
      </div>
      <div className="flex justify-center">
        <Link className="flex justify-center btn btn-primary" to="/apps">
          Show All
        </Link>
      </div>
    </div>
  );
};

export default Home;
