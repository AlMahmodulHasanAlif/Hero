import React from "react";
import { useParams } from "react-router";
import useProducts from "../Hooks/useProducts";
import RatingsChart from "./RatingsChart";
import downloadsIcon from "../assets/icon-downloads.png";
import ratings from "../assets/icon-ratings.png";
import reviewsIcon from "../assets/icon-review.png";
import { ToastContainer, toast } from "react-toastify";
import Spinner from "../Components/Spinner";

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useProducts();
  const app = apps.find((p) => p.id === Number(id));
  if (loading) return <Spinner />;
  const {
    image,
    title,
    companyName,
    description,
    reviews,
    ratingAvg,
    downloads,
    size,
  } = app;
  const installedList = JSON.parse(localStorage.getItem("installed")) || [];
  const isInstalled = installedList.some((p) => p.id === app.id);

  const handleInstall = () => {
    let updateList = [];
    const existingList = JSON.parse(localStorage.getItem("installed"));
    if (existingList) {
      const isDuplicate = existingList.some((p) => p.id === app.id);
      if (isDuplicate) {
        return toast("Already Installed"); 
      }
      updateList = [...existingList, app];
    } else {
      updateList.push(app);
    }
    localStorage.setItem("installed", JSON.stringify(updateList));
    toast(`${app.title} Installed on your device`);
  };
  return (
    <div className="px-20 pt-15 bg-gray-100">
      <div className="  md:flex gap-5 ">
        <div>
          <img
            src={image}
            alt={title}
            className="rounded-xl shadow-sm h-full"
          />
        </div>
        <div className=" flex-1">
          <h2 className="card-title font-bold text-3xl">{title}</h2>
          <p className=" text-[#627382]">
            Developed By&nbsp;
            <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              {companyName}
            </span>
          </p>
          <div className="py-3">
            <hr className="text-gray-300" />
          </div>
          <div className="md:flex gap-10 pb-2">
            <div className="">
              <img className="" src={downloadsIcon} alt="download icon" />
              <p>Downloads</p>
              <h2 className="font-bold text-4xl">{downloads}</h2>
            </div>
            <div className="py-5 md:py-0">
              <img src={ratings} alt="ratings icon" />
              <p>Average Ratings</p>
              <h2 className="font-bold text-4xl">{ratingAvg}</h2>
            </div>
            <div>
              <img src={reviewsIcon} alt="review icon" />
              <p>Total Reviews</p>
              <h2 className="font-bold text-4xl">{reviews}</h2>
            </div>
          </div>
          <div>
            <button
              onClick={handleInstall}
              disabled={isInstalled}
              className={`btn ${
                isInstalled ? "bg-gray-400 cursor-not-allowed" : "bg-[#00D390]"
              } text-white`}
            >
              {isInstalled ? "Installed" : `Install Now (${app.size}MB)`}
            </button>
          </div>
        </div>
      </div>

      <div className="py-10">
        <hr className="text-gray-300" />
      </div>
      <div className="ml-[-20px]">
        <h2 className="ml-[20px] font-semibold text-[1.5rem]">Ratings</h2>
        <RatingsChart ratings={app.ratings} />
      </div>
      <div className="py-10">
        <hr className="text-gray-300" />
      </div>
      <h2 className="font-semibold text-[1.5rem]">Description</h2>
      <p className="text-[#627382] pb-10">{description}</p>
      <ToastContainer />
    </div>
  );
};

export default AppDetails;
