import React from "react";
import { useParams } from "react-router";
import useProducts from "../Hooks/useProducts";
import RatingsChart from "./RatingsChart";

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading, error } = useProducts();
  const app = apps.find((p) => p.id === Number(id));
  if (loading) return <p>Loading app details</p>;
  const {
    image,
    title,
    companyName,
    description,
    reviews,
    ratingAvg,
    downloads,
  } = app;
  const handleInstall = () => {
    let updateList = [];
    const existingList = JSON.parse(localStorage.getItem("installed"));
    if (existingList) {
      const isDuplicate = existingList.some((p) => p.id === app.id);
      if (isDuplicate) {
        return alert("Already Installed");
      }
      updateList = [...existingList, app];
    } else {
      updateList.push(app);
    }
    localStorage.setItem("installed", JSON.stringify(updateList));
    alert("installing");
  };
  return (
    <div>
      <div className=" bg-base-100 h-77 shadow-sm flex">
        <figure className="px-2 py-4 bg-gray-100 h-70 max-w-[15rem] object-cover ">
          <img src={image} alt={title} className="rounded-xl" />
        </figure>
        <div className="">
          <h2 className="card-title font-bold text-3xl">{title}</h2>
          <p className=" text-[#627382]">
            Developed By
            <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              {companyName}
            </span>
          </p>

          <div className="stats shadow">
            <div className="stat">
              <div className="stat-figure text-primary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="inline-block h-8 w-8 stroke-current"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  ></path>
                </svg>
              </div>
              <div className="stat-title">Downloads</div>
              <div className="stat-value text-primary">{downloads}</div>
            </div>

            <div className="stat">
              <div className="stat-figure text-secondary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="inline-block h-8 w-8 stroke-current"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  ></path>
                </svg>
              </div>
              <div className="stat-title">Average Ratings</div>
              <div className="stat-value text-secondary">{ratingAvg}</div>
            </div>

            <div className="stat">
              <div className="stat-figure text-secondary">
                <div className="avatar avatar-online"></div>
              </div>
              <div className="stat-title">Total Reviews</div>
              <div className="stat-value">{reviews}</div>
            </div>
          </div>
          <div>
            <button onClick={() => handleInstall()} className="btn btn-primary">
              Install
            </button>
          </div>
        </div>
      </div>
            <RatingsChart ratings={app.ratings}/>
    </div>
  );
};

export default AppDetails;
